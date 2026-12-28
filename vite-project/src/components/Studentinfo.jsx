export default function Studentinfo({ student }) {
  let { name, rollno, department } = student;
  return (
    <div>
      <div className="border-4 border-gray-300 text-center p-4 m-4 rounded-md">
        <h2>Student Name:{name} </h2>
        <h3>Roll No:{rollno}</h3>
        <h3>department:{department}</h3>
      </div>
    </div>
  );
}
