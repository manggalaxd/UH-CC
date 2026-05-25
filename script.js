// API_URL sudah berisi /siswa di akhir
const API_URL = 'https://6ga43z1g6k.execute-api.us-east-1.amazonaws.com/prod/siswa';

async function fetchStudents() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        console.log("Data:", data);

        const tbody = document.querySelector('#studentsTable tbody');
        tbody.innerHTML = '';

        data.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${student.NIS}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.age}</td>
                <td>
                    <button onclick='editStudent(${JSON.stringify(student)})'>Edit</button>
                    <button onclick='deleteStudent("${student.NIS}")'>Hapus</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (err) {
        console.error('Gagal ambil data:', err);
    }
}

document.getElementById('studentForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const student = {
        NIS:   document.getElementById('student_id').value,
        name:  document.getElementById('name').value,
        class: document.getElementById('class').value,
        age:   parseInt(document.getElementById('age').value)
    };

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
    });

    e.target.reset();
    fetchStudents();
});

function editStudent(student) {
    document.getElementById('student_id').value = student.NIS;
    document.getElementById('name').value        = student.name;
    document.getElementById('class').value       = student.class;
    document.getElementById('age').value         = student.age;
}

async function deleteStudent(nis) {
    await fetch(API_URL + '/' + nis, {
        method: 'DELETE'
    });
    fetchStudents();
}

window.onload = fetchStudents;