import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from 'react-hot-toast'
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

// Validation schema using Yup
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email address").required("Email is required"),
  message: yup.string().required("Message is required"),
});

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    trigger
  } = useForm({
    resolver: yupResolver(schema),
    mode:"onChange"
  });

  const [loading, setLoading] = useState(false);



  const handleSuccess = () => {
    toast.success("Thank you. I will get back to you as soon as possible.", {
      style: {
        background: '#4ade80', // Tailwind green-400
        color: '#fff',
      },
    });
  }

  const handleError = (message) => {
    toast.error(message, {
      style: {
        background: '#f87171', // Tailwind red-400
        color: '#fff',
      },
    });
  };


  const handleChange = async (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
    
  };

  // handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   const formData = new FormData(e.target);
  //   formData.append("access_key", import.meta.env.VITE_APP_WEB3FORM_ACCESS_KEY);

  //   await axios.post(import.meta.env.VITE_APP_WEB3FORM_SUBMISSION_URL, formData).then(
  //     () => {
  //       setLoading(false);
  //       handleSuccess();

  //       setForm({
  //         name: "",
  //         email: "",
  //         message: "",
  //       });
  //     },
  //     (error) => {
  //       setLoading(false);
  //       console.error(error);
  //       handleError();
  //     }
  //   );
  // };
  const onSubmit = async (data) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("access_key", import.meta.env.VITE_APP_WEB3FORM_ACCESS_KEY);

    try {
      await axios.post(import.meta.env.VITE_APP_WEB3FORM_SUBMISSION_URL, formData);
      handleSuccess();
      reset(); // Reset form fields
    } catch (error) {
      const message = "Ahh, something went wrong. Please try again."
      console.error(error);
      handleError(message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit(onSubmit)}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              id="name"
              {...register("name")}
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
            {errors.name && <p className='text-red-500 px-2 text-xs'>{errors.name.message}</p>}
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              id="email"
              {...register("email")}
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
            {errors.email && <p className='text-red-500 px-2 text-xs'>{errors.email.message}</p>}
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              id="message"
              {...register("message")}
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What you want to say?'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
            {errors.message && <p className='text-red-500 px-2 text-xs'>{errors.message.message}</p>}
          </label>

          <button
            type='submit'
            disabled={loading}
            className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary'
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
