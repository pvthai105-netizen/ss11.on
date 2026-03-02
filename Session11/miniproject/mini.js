let people = [
  { id: 1, name: "Gojo Satoru", age: 19, gpa: 5.0, status: "active" },
  { id: 2, name: "Ryomen Sukuna", age: 19, gpa: 9.0, status: "active" },
  { id: 3, name: "Toji Fushiguro", age: 20, gpa: 8.0, status: "active" },
  { id: 4, name: "Mahoraga", age: 19, gpa: 9.0, status: "active" },
];
let choice;
const createStudent = () => {
  let id = +prompt(`Nhập Id mới cần thêm`);
  if (people.some((p) => p.id === id)) {
    alert(`ID đã tồn tại vui lòng nhập lại`);
    return;
  }
  let name = prompt(`Thêm tên mới`);
  let age = +prompt(`Nhập tuổi sinh viên mới`);
  let gpa = +prompt(`Nhập gpa của sinh viên mới`);
  let status = prompt(`Trạng thái hoạt động`).toLowerCase();
  let newStudent = {
    id: id,
    name: name,
    age: age,
    gpa: gpa,
    status: status,
  };
  people.push(newStudent);
  console.log("Thêm mới thành công!");
};

const readAllStudent = () => {
  if (people.length === 0) {
    console.log(`Danh sách sinh viên rỗng!`);
    return;
  }
  people.forEach((student) => {
    console.log(`
      Id: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}`);
  });
};

const filterScholarship = (listPeopleGood) =>
  listPeopleGood.filter((student) => student.gpa > 8.0);

const updateProfile = () => {
  let id = +prompt(`Nhập ID sinh viên cần cập nhật`);
  let student = people.find((n) => n.id === id);
  if (!student) {
    alert(`ID không tồn tại vui lòng nhập đúng để có thể cập nhật`);
    return;
  }
  let name = prompt(`Cập nhập tên: `);
  let gpa = +prompt(`Cập nhật điểm GPA: `);
  student.name = name;
  student.gpa = gpa;
};

const deletePeope = () => {
  let id = +prompt(`Nhập vào ID sinh viên cần cho cook:>>`);
  let studentIndext = people.findIndex((k) => k.id === id);
  if (studentIndext === -1) {
    alert(`Nhập đúng ID để có thể xóa`);
    return;
  }
  people.splice(studentIndext, 1);
};

const rankCon = () => {
  let ageStudent = people.some((m) => m.age < 18);
  if (ageStudent) {
    console.log(`Có tồn tại sinh viên < 18 tuổi`);
  } else {
    console.log(`Không tồn tại sinh viên < 18 tuổi`);
  }
  let statusStudent = people.every((j) => j.status === "active");
  if (statusStudent) {
    console.log(`Tất cả đểu đang ở trạng thái active`);
  } else {
    console.log(`Không phải tất cả đều đang ở trạng thái active`);
  }
};

const academicRonaldo = () => {
  if (people.length === 0) {
    alert(`Danh sách rỗng không thể tính trung bình cộng`);
    return;
  }
  let total = people.reduce((sum, p) => sum + p.gpa, 0);
  let average = total / people.length;
  return average;
};

const dataRonaldo = () => {
  if (!people.length) {
    alert(`Danh sách trống không thể chuẩn hóa`);
    return;
  }
  let newPeople = people.map((p) => ({ ...p, name: p.name.toUpperCase() }));
  console.log(newPeople);
};
do {
  choice = +prompt(`
<----STUDENT MANAGEMENT SYSTEM---->
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
----------------------------------------------->
Enter your choice:`);
  switch (choice) {
    case 1: {
      createStudent();
      alert(`Thêm mới thành công!`);
      break;
    }
    case 2: {
      readAllStudent();
      alert(`Danh sách đã được đọc`);
      break;
    }
    case 3: {
      let locSinhVien = filterScholarship(people);
      if (locSinhVien.length === 0) {
        alert(`Không có sinh viên nào thỏa mãn điều kiện`);
      } else {
        console.table(locSinhVien);
      }
      const saber = locSinhVien
        .map((s) => `Name: ${s.name} | GPA: ${s.gpa}`)
        .join("\n");
      alert(`Danh sách sinh viên đủ điều kiện học bổng: 
${saber}`);
      break;
    }
    case 4: {
      updateProfile();
      alert(`Cập nhật thành công!`);
      break;
    }
    case 5: {
      deletePeope();
      alert(`Xóa sv thành công!`);
      break;
    }
    case 6: {
      rankCon();
      alert(`Kiểm tra thành công!`);
      break;
    }
    case 7: {
      academicRonaldo();
      alert(`Đã tính thành công trung bình cộng GPA!`);
      break;
    }
    case 8: {
      dataRonaldo(people);
      alert(`Chuẩn hóa dữ liệu thành công!`);
      break;
    }
    case 0: {
      alert(`See you again :>>>>>`);
      break;
    }
    default: {
      alert(`Please select the correct option.`);
    }
  }
} while (choice !== 0);
