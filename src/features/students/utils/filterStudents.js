export const filterStudents = (students, search) => {
    if (!Array.isArray(students))
        return [];
    const query = search.toLowerCase();
    return students.filter(s => s.name.toLowerCase().includes(query) ||
        s.class.toLowerCase().includes(query));
};
