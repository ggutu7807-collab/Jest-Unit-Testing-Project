// Student Management Functions

function getStudentName(name) {
    return name;
}

function calculateAverage(mark1, mark2, mark3) {
    return (mark1 + mark2 + mark3) / 3;
}

function isPassed(mark) {
    return mark >= 50;
}

module.exports = {
    getStudentName,
    calculateAverage,
    isPassed
};