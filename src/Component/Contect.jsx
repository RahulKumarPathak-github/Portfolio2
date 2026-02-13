// import React from "react";
// import axios from "axios";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";

// const Contect = () => {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   const onSubmit = async (data) => {
//     try {
//       await axios.post("https://getform.io/f/raeqjora", data);
//       toast.success("Message Sent Successfully ✅");
//       reset();
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong ❌");
//     }
//   };

//   return (
//     <div className="max-w-screen-2xl justify-center container mx-auto px-4 md:px-20 my-10">
//       <h1 className="text-3xl font-bold mb-4">Contact Me</h1>

//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-gray-200  text-center  p-6 rounded-lg w-96"
//       >
//         <div className="mb-4">
//           <input
//             {...register("name", { required: true })}
//             placeholder="Full Name"
//             className="w-full p-2 border rounded"
//           />
//           {errors.name && (
//             <p className="text-red-500">Name is required</p>
//           )}
//         </div>

//         <div className="mb-4">
//           <input
//             {...register("email", { required: true })}
//             placeholder="Email"
//             type="email"
//             className="w-full p-2 border rounded"
//           />
//           {errors.email && (
//             <p className="text-red-500">Email is required</p>
//           )}
//         </div>

//         <div className="mb-4">
//           <textarea
//             {...register("message", { required: true })}
//             placeholder="Message"
//             className="w-full p-2 border rounded"
//           />
//           {errors.message && (
//             <p className="text-red-500">Message is required</p>
//           )}
//         </div>

//         <button
//           type="submit"
//           className="bg-black text-white px-4 py-2 rounded"
//         >
//           Send
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Contect;

import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Forminit } from "forminit";

const forminit = new Forminit();

const Contect = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();

    // FormInit required field names
    formData.append("fi-sender-fullName", data.name);
    formData.append("fi-sender-email", data.email);
    formData.append("fi-text-your-message", data.message);

    const { error } = await forminit.submit(
      import.meta.env.VITE_FORMINIT_API_KEY, // your form ID
      formData
    );

    if (!error) {
      toast.success("Message Sent Successfully ✅");
      reset();
    } else {
      toast.error("Something went wrong ❌");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-center">
          Contact Me
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-200 p-6 rounded-lg shadow-lg"
        >
          <div className="mb-4">
            <input
              {...register("name", { required: true })}
              placeholder="Full Name"
              className="w-full p-2 border rounded"
            />
            {errors.name && (
              
              <p className="text-red-500">Name is required</p>
            )}
          </div>

          <div className="mb-4">
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="Email"
              className="w-full p-2 border rounded"
            />
            {errors.email && (
              <p className="text-red-500">Email is required</p>
            )}
          </div>

          <div className="mb-4">
            <textarea
              {...register("message", { required: true })}
              placeholder="Message"
              className="w-full p-2 border rounded"
            />
            {errors.message && (
              <p className="text-red-500">Message is required</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-black text-white px-4 py-2 rounded w-full"
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contect;
