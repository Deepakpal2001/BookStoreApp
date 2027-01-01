import React from "react";
import { useForm } from "react-hook-form";

function Contact() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitSuccessful },
    } = useForm();

    const onSubmit = (data) => {
        // TODO: send to your backend, e.g. axios.post("http://localhost:4001/contact", data)
        console.log(data);
        reset();
    };

    return (
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
            <div className="text-center max-w-xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold">
                    Contact <span className="text-pink-500">us</span>
                </h1>
                <p className="mt-4 opacity-80">
                    Have a question or feedback? Send us a message and we will reply soon.
                </p>
            </div>

            <div className="grid gap-10 mt-12 md:grid-cols-2 max-w-4xl mx-auto">
                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block mb-1 text-sm font-medium">Name</label>
                        <input
                            type="text"
                            placeholder="Your name"
                            className="input input-bordered w-full"
                            {...register("name", { required: "Name is required" })}
                        />
                        {errors.name && (
                            <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-medium">Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="input input-bordered w-full"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Enter a valid email address",
                                },
                            })}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-medium">Message</label>
                        <textarea
                            rows={5}
                            placeholder="How can we help?"
                            className="textarea textarea-bordered w-full"
                            {...register("message", { required: "Message is required" })}
                        />
                        {errors.message && (
                            <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="btn bg-pink-500 hover:bg-pink-700 text-white border-none"
                    >
                        Send message
                    </button>

                    {isSubmitSuccessful && (
                        <p className="text-sm text-green-600">Message sent. Thank you!</p>
                    )}
                </form>

                {/* Contact info */}
                <div className="space-y-6">
                    <div className="rounded-xl border border-base-300 p-6">
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-sm opacity-80 mt-1">support@bookstore.com</p>
                    </div>
                    <div className="rounded-xl border border-base-300 p-6">
                        <h3 className="font-semibold">Phone</h3>
                        <p className="text-sm opacity-80 mt-1">+91 98765 43210</p>
                    </div>
                    <div className="rounded-xl border border-base-300 p-6">
                        <h3 className="font-semibold">Address</h3>
                        <p className="text-sm opacity-80 mt-1">Noida, Uttar Pradesh, India</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
