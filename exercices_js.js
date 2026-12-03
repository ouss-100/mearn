
console.log('--- 1. Destructuring ---');
const user = { name: 'Oussama', role: 'student' };
const { name, role: status = 'visitor' } = user;
console.log(name, status);

const guest = { name: 'Guest' };
const { name: guestName, role: guestStatus = 'visitor' } = guest;
console.log(guestName, guestStatus);

console.log('--- 2. Spread ---');
const originalArticles = [
  { id: 1, title: 'Introduction to MERN Stack' },
  { id: 2, title: 'Mastering Asynchronous Node.js' }
];
const updatedArticles = [...originalArticles, { id: 3, title: 'Express Middleware Pipeline' }];
console.log('Original :', originalArticles.length);
console.log('Updated  :', updatedArticles.length);
console.log('Same reference?', originalArticles === updatedArticles);

console.log('--- 3. filter + map ---');
const students = [
  { id: 1, name: 'Youssef', grade: 16 },
  { id: 2, name: 'Aya', grade: 18 },
  { id: 3, name: 'Karim', grade: 11 },
  { id: 4, name: 'Salma', grade: 15 }
];
const formatted = students
  .filter((s) => s.grade >= 15)
  .map((s) => `${s.name.toUpperCase()} - GRADE: ${s.grade}`);
console.log(formatted);


console.log('--- 4. async/await ---');
const fetchData = (shouldFail = false) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error('Simulated retrieval failure'));
      else resolve({ id: 1, title: 'Data retrieved after 500 ms' });
    }, 500);
  });

async function getData(shouldFail = false) {
  try {
    const data = await fetchData(shouldFail);
    console.log('Success:', data);
  } catch (error) {
    console.log('Error caught:', error.message);
  }
}

(async () => {
  await getData();
  await getData(true);
})();
