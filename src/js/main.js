// This file contains the JavaScript code for the CV webpage.
// It handles dynamic content loading, interactivity, and other client-side functionality.

document.addEventListener('DOMContentLoaded', () => {
    fetch('data/resume.json')
        .then(response => response.json())
        .then(data => {
            displayResume(data);
        })
        .catch(error => console.error('Error loading resume data:', error));
});

function displayResume(data) {
    const resumeSection = document.getElementById('resume');
    
    // Example of displaying personal information
    const personalInfo = `
        <h1>${data.name}</h1>
        <h2>${data.title}</h2>
        <p>${data.email}</p>
        <p>${data.phone}</p>
    `;
    resumeSection.innerHTML += personalInfo;

    // Display work experience
    data.workExperience.forEach(job => {
        const jobEntry = `
            <h3>${job.position} at ${job.company}</h3>
            <p>${job.dates}</p>
            <p>${job.description}</p>
        `;
        resumeSection.innerHTML += jobEntry;
    });

    // Display education
    data.education.forEach(edu => {
        const eduEntry = `
            <h3>${edu.degree} in ${edu.field} from ${edu.institution}</h3>
            <p>${edu.dates}</p>
        `;
        resumeSection.innerHTML += eduEntry;
    });

    // Display skills
    const skillsList = data.skills.map(skill => `<li>${skill}</li>`).join('');
    resumeSection.innerHTML += `<h3>Skills</h3><ul>${skillsList}</ul>`;
}