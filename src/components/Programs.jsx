import React, { useEffect, useState } from "react";
import axios from "axios";

const Programs = () => {

    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPrograms();
    }, []);

    const fetchPrograms = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/api/programs/public"
            );

            setPrograms(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="container mt-5 text-center">
                <h4>Loading programs...</h4>
            </div>
        );

    }

    return (

        <section className="programs-section">

            <div className="container">

                <h2 className="program-title">
                    Weekly Ministry Programs
                </h2>

                <p className="program-subtitle">
                    Join us in worship, prayer and fellowship.
                </p>

                <div className="row">

                    {programs.length === 0 ? (

                        <div className="col-12 text-center">

                            <h4>No programs available.</h4>

                        </div>

                    ) : (

                        programs.map((program) => (

                            <div
                                className="col-lg-4 col-md-6 mb-4"
                                key={program.id}
                            >

                                <div className="program-card">

                                    {program.featured === 1 && (

                                        <span className="featured-badge">
                                            Featured
                                        </span>

                                    )}

                                    <h3>{program.title}</h3>

                                    <hr />

                                    <p>
                                        <strong>📅 Day:</strong>{" "}
                                        {program.day}
                                    </p>

                                    <p>
                                        <strong>🕒 Time:</strong>{" "}
                                        {program.start_time} - {program.end_time}
                                    </p>

                                    <p>
                                        <strong>📍 Location:</strong>{" "}
                                        {program.location}
                                    </p>

                                    <p>{program.description}</p>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </section>

    );

};

export default Programs;