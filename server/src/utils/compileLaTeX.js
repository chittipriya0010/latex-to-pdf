const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const tempDir = path.join(__dirname, '../../temp');
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}

// Ensure the absolute path to pdflatex is used if it's not in PATH
const pdflatexPath = fs.existsSync('C:\\Program Files\\MiKTeX\\miktex\\bin\\x64\\pdflatex.exe')
    ? 'C:\\Program Files\\MiKTeX\\miktex\\bin\\x64\\pdflatex.exe'
    : 'pdflatex';

/**
 * Compiles a LaTeX string to a PDF buffer using native child_process.
 */
const compileLaTeX = (latexContent) => {
    return new Promise((resolve, reject) => {
        const jobName = `job_${uuidv4()}`;
        const texFilePath = path.join(tempDir, `${jobName}.tex`);
        const pdfFilePath = path.join(tempDir, `${jobName}.pdf`);

        // Write the raw latex to a .tex file
        fs.writeFileSync(texFilePath, latexContent);

        // -interaction=batchmode allows MiKTeX to auto-install missing packages and not hang on prompts
        const args = [
            '-interaction=batchmode',
            `-output-directory=${tempDir}`,
            `-jobname=${jobName}`,
            texFilePath
        ];

        execFile(pdflatexPath, args, { cwd: tempDir, timeout: 60000 }, (error, stdout, stderr) => {
            // Regardless of some interaction errors, if PDF is generated, we might want to return it
            if (fs.existsSync(pdfFilePath)) {
                try {
                    const pdfBuffer = fs.readFileSync(pdfFilePath);
                    resolve(pdfBuffer);
                } catch (err) {
                    reject(new Error(`Could not read generated PDF: ${err.message}`));
                }
            } else {
                console.error('pdflatex output:', stdout);
                console.error('pdflatex stderr:', stderr);
                if (error) {
                    console.error('Compilation Error:', error.message);
                }
                reject(new Error('LaTeX compilation failed. Check backend console for details.'));
            }

            // Cleanup temp files asynchronously
            fs.readdir(tempDir, (err, files) => {
                if (!err) {
                    files.forEach(file => {
                        if (file.startsWith(jobName)) {
                            fs.unlink(path.join(tempDir, file), () => { }); // Ignore cleanup errors
                        }
                    });
                }
            });
        });
    });
};

module.exports = { compileLaTeX };
