export default function Signup() {
  return (
    <div className="max-w-md p-6 mx-auto mt-10 rounded shadow-md bg-zinc-300">
      <form className="space-y-4">
        <h1 className="font-bold">SIGNUP HERE</h1>
        <label className="block mb-1 font-medium text-gray-700">
          Full Name
        </label>
        <input type="text" placeholder="Enter your Full Name" />
        <label className="block mb-1 font-medium text-gray-700">Email</label>
        <input type="text" placeholder="Enter Your Email" />
        <label className="block gap-4 mb-1 font-medium text-gray-700 ">Gender</label>
        <div>
          <label className="m-4">
            <input type="radio" id="male" name="gender" value="male" />
            Male
          </label>
          <label>
            <input type="radio" id="female" name="gender" value="emale" />
            Female
          </label>
        </div>
          <div className="m-4">
            <label className="block mb-1 font-medium text-gray-700">Phone Number</label>
            <input type="text" placeholder="Enter your Phone Number" />
          </div>
          <button className="bg-gray-300 hover:bg-gray-400">Submit</button>
      </form>
    </div>
  );
}
