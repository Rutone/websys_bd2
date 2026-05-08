export const studentCourses = [
  {
    id: 101,
    name: "Веб систем ба технологи",
    code: "F.ITM301",
    teacher: "Т.Золбоо",
  },
  {
    id: 102,
    name: "Өгөгдлийн сан",
    code: "F.ITM302",
    teacher: "Энхзул",
  },
];

export const courseAssignments = {
  101: [
    {
      id: 1006,
      title: "React state ашиглах",
      description: "Component state ашиглан жижиг interactive хэсэг хийх.",
      createdAt: "2026-04-24T10:30:00",
      dueAt: "2026-05-08T23:59:00",
      status: "submitted",
      submission: {
        text: "React state ашигласан counter болон todo хэсгийг хийж илгээсэн.",
        youtubeUrl: "https://youtu.be/dQw4w9WgXcQ",
        fileName: "react-state-demo.zip",
      },
    },
    {
      id: 1005,
      title: "Form validation",
      description: "Input шалгалт болон алдааны message харуулах.",
      createdAt: "2026-04-20T09:00:00",
      dueAt: "2026-05-03T23:59:00",
      status: "graded",
      grade: { point: 8, total: 10, comment: "Validation хэсэг зөв ажилласан. Error message-ийн өнгийг илүү тодруулбал сайн." },
      submission: {
        text: "Form validation-ийн screenshot болон тайлбарыг хавсаргасан.",
        imageName: "validation-preview.png",
        fileName: "form-validation.pdf",
      },
    },
    {
      id: 1004,
      title: "Responsive layout",
      description: "Tailwind ашиглан mobile болон desktop layout хийх.",
      createdAt: "2026-04-16T11:15:00",
      dueAt: "2026-04-29T23:59:00",
      status: "late",
    },
    {
      id: 1003,
      title: "YouTube embed",
      description: "Видео материалыг embed хэлбэрээр харуулах.",
      createdAt: "2026-04-12T14:20:00",
      dueAt: "2026-04-25T23:59:00",
      status: "empty",
    },
    {
      id: 1002,
      title: "CSS card design",
      description: "Хичээлийн card болон list UI загварчлах.",
      createdAt: "2026-04-08T08:40:00",
      dueAt: "2026-04-20T23:59:00",
      status: "graded",
      grade: { point: 9, total: 10, comment: "" },
      submission: {
        text: "Card design-ийн Figma screenshot болон CSS тайлбар илгээсэн.",
        imageName: "course-card-design.png",
      },
    },
    {
      id: 1001,
      title: "HTML form хийх",
      description: "Даалгавар илгээх үндсэн form бүтээх.",
      createdAt: "2026-04-01T10:00:00",
      dueAt: "2026-04-12T23:59:00",
      status: "graded",
      grade: { point: 10, total: 10, comment: "Form-ийн бүтэц цэвэр, шаардлага бүрэн хангагдсан." },
      submission: {
        text: "HTML form-ийн source code болон богино тайлбар илгээсэн.",
        fileName: "html-form.zip",
      },
    },
  ],
  102: [
    {
      id: 2006,
      title: "SQL join дасгал",
      description: "INNER JOIN, LEFT JOIN ашиглан query бичих.",
      createdAt: "2026-04-25T12:00:00",
      dueAt: "2026-05-09T23:59:00",
      status: "submitted",
      submission: {
        text: "JOIN query-ийн жишээ болон үр дүнгийн screenshot илгээсэн.",
        imageName: "sql-join-result.png",
        fileName: "join-queries.sql",
      },
    },
    {
      id: 2005,
      title: "ERD diagram",
      description: "Сонгосон системийн entity relationship diagram байгуулах.",
      createdAt: "2026-04-21T10:10:00",
      dueAt: "2026-05-04T23:59:00",
      status: "empty",
    },
    {
      id: 2004,
      title: "Normalization",
      description: "1NF, 2NF, 3NF дүрмээр хүснэгт зохион байгуулах.",
      createdAt: "2026-04-17T09:30:00",
      dueAt: "2026-04-30T23:59:00",
      status: "late",
    },
    {
      id: 2003,
      title: "CRUD query",
      description: "INSERT, SELECT, UPDATE, DELETE query бичих.",
      createdAt: "2026-04-13T15:45:00",
      dueAt: "2026-04-26T23:59:00",
      status: "graded",
      grade: { point: 7, total: 10, comment: "UPDATE query дээр WHERE нөхцөлөө илүү тодорхой бичээрэй." },
      submission: {
        text: "CRUD query-үүдийг нэг SQL файлд бичиж илгээсэн.",
        fileName: "crud-query.sql",
      },
    },
    {
      id: 2002,
      title: "Table relationship",
      description: "Primary key болон foreign key холбоос тодорхойлох.",
      createdAt: "2026-04-09T11:00:00",
      dueAt: "2026-04-21T23:59:00",
      status: "graded",
      grade: { point: 9, total: 10, comment: "" },
      submission: {
        text: "PK/FK холбоосын diagram болон тайлбар илгээсэн.",
        imageName: "table-relationship.png",
        fileName: "relationship-diagram.pdf",
      },
    },
    {
      id: 2001,
      title: "Database schema",
      description: "Өгөгдлийн сангийн анхны schema загвар гаргах.",
      createdAt: "2026-04-02T09:00:00",
      dueAt: "2026-04-14T23:59:00",
      status: "late",
    },
  ],
};

export function getCourse(courseId) {
  return studentCourses.find((course) => String(course.id) === String(courseId));
}

export function getAssignments(courseId) {
  return [...(courseAssignments[courseId] || [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getAssignment(courseId, assignmentId) {
  return (courseAssignments[courseId] || []).find(
    (assignment) => String(assignment.id) === String(assignmentId)
  );
}

export function getNearestDueAssignment() {
  const now = Date.now();
  const all = Object.entries(courseAssignments).flatMap(([courseId, assignments]) =>
    assignments.map((assignment) => ({ ...assignment, courseId }))
  );

  const upcoming = all
    .filter((assignment) => new Date(assignment.dueAt).getTime() > now)
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());

  return upcoming[0] || all.sort((a, b) => new Date(b.dueAt).getTime() - new Date(a.dueAt).getTime())[0];
}
