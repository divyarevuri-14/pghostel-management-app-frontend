import { useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/common/Navbar";

export default function JoinHostel() {
  const [form, setForm] = useState({
    phone: "",
    fatherName: "",
    fatherPhone: "",
    motherName: "",
    motherPhone: "",
    yearOfStudy: "",
    hostelId: "",
    joiningDate: "",
    monthlyFee: "",
    advanceFee: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitJoinRequest = async () => {
    try {
      await api.post("/hostel/join", form);
      alert("Join request submitted successfully!");
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto p-6 bg-white mt-6 rounded shadow space-y-6">
        <h2 className="text-2xl font-bold text-center">
          Join Hostel Request
        </h2>

        {/* Personal Details */}
        <section>
          <h3 className="font-semibold mb-2">Personal Details</h3>
          <input name="phone" placeholder="Phone Number" onChange={handleChange} className="input" />
        </section>

        {/* Parent Details */}
        <section>
          <h3 className="font-semibold mb-2">Parent Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <input name="fatherName" placeholder="Father Name" onChange={handleChange} className="input" />
            <input name="fatherPhone" placeholder="Father Phone" onChange={handleChange} className="input" />
            <input name="motherName" placeholder="Mother Name" onChange={handleChange} className="input" />
            <input name="motherPhone" placeholder="Mother Phone" onChange={handleChange} className="input" />
          </div>
        </section>

        {/* Academic */}
        <section>
          <h3 className="font-semibold mb-2">Academic Details</h3>
          <input name="yearOfStudy" placeholder="Year of Study" onChange={handleChange} className="input" />
        </section>

        {/* Hostel */}
        <section>
          <h3 className="font-semibold mb-2">Hostel Details</h3>
          <input name="hostelId" placeholder="Hostel ID" onChange={handleChange} className="input" />
          <input type="date" name="joiningDate" onChange={handleChange} className="input mt-2" />
        </section>

        {/* Fee */}
        <section>
          <h3 className="font-semibold mb-2">Fee Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <input name="monthlyFee" placeholder="Monthly Fee" onChange={handleChange} className="input" />
            <input name="advanceFee" placeholder="Advance Fee" onChange={handleChange} className="input" />
          </div>
        </section>

        <button
          onClick={submitJoinRequest}
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
        >
          Submit Join Request
        </button>
      </div>
    </>
  );
}

