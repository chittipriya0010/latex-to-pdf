const { compileLaTeX } = require('./compileLaTeX');
const fs = require('fs');
const path = require('path');

const latexContent = `\\documentclass[letterpaper,10pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\usepackage[T1]{fontenc}

\\pagestyle{fancy}
\\fancyhf{}
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

\\begin{document}

\\begin{center}
    \\textbf{\\Huge \\scshape Test Resume}
\\end{center}

\\section*{Summary}
This is a test compilation of a complex resume document.

\\end{document}`;

async function test() {
    try {
        console.log('Starting compile...');
        const pdfBuffer = await compileLaTeX(latexContent);
        fs.writeFileSync(path.join(__dirname, 'test.pdf'), pdfBuffer);
        console.log('Success! Saved test.pdf');
    } catch (error) {
        console.error('Error in test:', error);
    }
}

test();
