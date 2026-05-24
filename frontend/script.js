const API_URL = 'http://localhost:5000/api/students';

const studentForm = document.getElementById('student-form');
const studentTableBody = document.getElementById('student-table-body');
const searchInput = document.getElementById('search-input');
const submitBtn = document.getElementById('submit-btn');
const formTitle = document.getElementById('form-title');
const clearBtn = document.getElementById('clear-btn');

let isEditMode = false;


document.addEventListener('DOMContentLoaded', () => fetchStudents());


async function fetchStudents(searchTerm = '') {
  try {
    const res = await fetch(`${API_URL}?search=${searchTerm}`);
    const students = await res.json();
    
    studentTableBody.innerHTML = '';
    students.forEach(student => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${student.studentId}</td>
        <td>${student.fullName}</td>
        <td>${student.course}</td>
        <td>${student.contactNumber}</td>
        <td>
          <button class="btn btn-edit" onclick="enableEdit(${JSON.stringify(student).replace(/"/g, '&quot;')})">Edit</button>
          <button class="btn btn-delete" onclick="deleteStudent('${student.studentId}')">Delete</button>
        </td>
      `;
      studentTableBody.appendChild(row);
    });
  } catch (err) {
    console.error('Error fetching profiles:', err);
  }
}


studentForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const studentData = {
    studentId: document.getElementById('studentId').value,
    fullName: document.getElementById('fullName').value,
    age: document.getElementById('age').value,
    email: document.getElementById('email').value,
    course: document.getElementById('course').value,
    contactNumber: document.getElementById('contactNumber').value,
    address: document.getElementById('address').value
  };

  try {
    let response;
    if (isEditMode) {
      response = await fetch(`${API_URL}/${studentData.studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
    } else {
      response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
    }

    const data = await response.json();
    if (response.ok) {
      alert(data.message);
      resetForm();
      fetchStudents();
    } else {
      alert(data.error || data.message);
    }
  } catch (err) {
    console.error('Submission failed:', err);
  }
});

function enableEdit(student) {
  isEditMode = true;
  formTitle.innerText = 'Edit Student Details';
  submitBtn.innerText = 'Update Student';
  document.getElementById('studentId').disabled = true;

  document.getElementById('studentId').value = student.studentId;
  document.getElementById('fullName').value = student.fullName;
  document.getElementById('age').value = student.age;
  document.getElementById('email').value = student.email;
  document.getElementById('course').value = student.course;
  document.getElementById('contactNumber').value = student.contactNumber;
  document.getElementById('address').value = student.address;
}


async function deleteStudent(id) {
  if (!confirm('Are you sure you want to delete this record?')) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await res.json();
    alert(data.message);
    fetchStudents();
  } catch (err) {
    console.error('Deletion error:', err);
  }
}


searchInput.addEventListener('input', (e) => {
  fetchStudents(e.target.value);
});


clearBtn.addEventListener('click', resetForm);

function resetForm() {
  studentForm.reset();
  isEditMode = false;
  formTitle.innerText = 'Register New Student';
  submitBtn.innerText = 'Save Student';
  document.getElementById('studentId').disabled = false;
}
