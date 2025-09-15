function Grade(score) {
    if (score >= 90) {
        return "A+";
    } else if (score >= 80) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else if (score >= 50) {
        return "D";
    } else if (score >= 40) {
        return "E";
        
    }    
     else {
        return "F";
    }
}

const studentScore = 99;
console.log("Grade: " + Grade(studentScore));