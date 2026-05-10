export const getGradePoint = (grade: string): number => {
  switch (grade) {
    case "A": return 5;
    case "B": return 4;
    case "C": return 3;
    case "D": return 2;
    case "E": return 1; // Sometimes used, usually 1
    case "F": return 0;
    default: return 0;
  }
};

export const getGradeLetter = (point: number): string => {
  if (point === 5) return "A";
  if (point === 4) return "B";
  if (point === 3) return "C";
  if (point === 2) return "D";
  if (point === 1) return "E";
  return "F";
};

export const calculateCGPA = (grades: Record<string, number>, courses: any[]) => {
  let totalUnits = 0;
  let totalPoints = 0;

  courses.forEach(course => {
    if (grades[course.code] !== undefined) {
      totalUnits += course.units;
      totalPoints += (course.units * grades[course.code]);
    }
  });

  return totalUnits === 0 ? 0 : (totalPoints / totalUnits).toFixed(2);
};

export const calculateSemesterGPA = (grades: Record<string, number>, semesterCourses: any[]) => {
  return calculateCGPA(grades, semesterCourses);
};
