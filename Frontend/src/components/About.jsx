import React from "react";
import { Link } from "react-router-dom";

const stats = [
    { label: "Books", value: "500+" },
    { label: "Free courses", value: "50+" },
    { label: "Learners", value: "10k+" },
];

const features = [
    {
        title: "Free courses",
        text: "Start learning without paying anything. New free courses are added regularly.",
    },
    {
        title: "Handpicked books",
        text: "Every book is chosen for quality, so you spend time reading, not searching.",
    },
    {
        title: "Learn at your pace",
        text: "Read and study whenever you want, on any device.",
    },
];

function About() {
    return (
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
            {/* Intro */}
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold">
                    About <span className="text-pink-500">bookStore</span>
                </h1>
                <p className="mt-4 opacity-80">
                    bookStore is a place to find good books and learn something new every
                    day. We want learning to be simple, affordable and open to everyone.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto text-center">
                {stats.map((s) => (
                    <div key={s.label} className="rounded-xl border border-base-300 p-4">
                        <p className="text-2xl md:text-3xl font-bold text-pink-500">{s.value}</p>
                        <p className="text-sm opacity-70">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* What we offer */}
            <div className="mt-16">
                <h2 className="text-2xl font-semibold text-center">What we offer</h2>
                <div className="grid gap-6 mt-8 md:grid-cols-3">
                    {features.map((f) => (
                        <div
                            key={f.title}
                            className="rounded-xl border border-base-300 p-6 hover:shadow-lg transition"
                        >
                            <h3 className="font-semibold text-lg">{f.title}</h3>
                            <p className="mt-2 text-sm opacity-80">{f.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mission */}
            <div className="mt-16 max-w-3xl mx-auto text-center">
                <h2 className="text-2xl font-semibold">Our mission</h2>
                <p className="mt-3 opacity-80">
                    To make quality learning material easy to reach, so anyone can build
                    new skills one book and one course at a time.
                </p>
                <Link
                    to="/course"
                    className="btn mt-6 bg-pink-500 hover:bg-pink-700 text-white border-none"
                >
                    Browse courses
                </Link>
            </div>
        </div>
    );
}

export default About;
