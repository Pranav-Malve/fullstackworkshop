import Studentinfo from "../components/Studentinfo";
export default function Home() {
  let data = [
    { name: "om", rollno: 101, department: "AI" },
    { name: "Pritam", rollno: 102, department: "AI" },
    { name: "Sanket", rollno: 103, department: "AI" },
  ];

  return (
    <>
      <div className="text-center text-8xl font-extrabold font-sans">
        Student Information
      </div>
      {/* <Studentinfo /> */}
      {data.map((student, index) => (
        <Studentinfo key={index} student={student} />
      ))}
    </>
  );
}
