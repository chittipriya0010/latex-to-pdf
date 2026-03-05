const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const defaultLatex = `\\documentclass{article}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{My Document}
\\author{Author Name}
\\date{\\today}

\\begin{document}

\\maketitle

\\section{Introduction}
Welcome to your LaTeX editor! Start writing your document here.

\\section{Mathematics}
Here is an inline equation: $E = mc^2$

And a display equation:
\\begin{equation}
  \\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}
\\end{equation}

\\section{Conclusion}
This is your first LaTeX document. Happy writing!

\\end{document}`;

const Project = sequelize.define('Project', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Untitled Project',
        validate: {
            notEmpty: true,
        },
    },
    content: {
        type: DataTypes.TEXT('long'), // For long LaTeX strings
    },
}, {
    timestamps: true,
    hooks: {
        beforeCreate: (project) => {
            if (!project.content) {
                project.content = defaultLatex;
            }
        }
    }
});

module.exports = Project;
