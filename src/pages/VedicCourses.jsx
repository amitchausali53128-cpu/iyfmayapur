import { useState, useEffect } from "react";
import { CourseCard } from "../components/Card";
import { Link } from "react-router-dom";
import { getCourses } from "../utils/lmsState";
import FadeUp from "../utils/motions/FadeUp";

export default function VedicCourses() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchVedicCourses() {
            try {
                setIsLoading(true);
                const allCourses = await getCourses();
                const vedicCourses = (allCourses || []).filter(c => c.category === 'Vedic');
                setCourses(vedicCourses);
            } catch (err) {
                console.error("Error loading Vedic courses:", err);
            } finally {
                setIsLoading(false);
            }
        }

        fetchVedicCourses();
    }, []);

    const headingStyle = {
        fontSize: '3rem',
        fontWeight: 'bold',
        color: '#ffffff',
        fontFamily: 'Merryweather, serif',
        textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
    };

    const pageStyle = {
        textAlign: 'center', 
        alignItems: 'center', 
        backgroundImage: `url('/dev.jpg')`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        color: '#fff', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        gap: '1rem',
        height: '70vh',
        overflow: 'hidden',
        position: 'relative'
    };

    const buttonStyle = {
        padding: '0.75rem 1.5rem',
        fontSize: '1rem',
        fontFamily: 'open-sans, sans-serif',
        backgroundColor: '#e6a64c',
        color: '#ffffff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
        transition: 'all 0.3s ease'
    };

    const subtitleStyle = {
        color: '#f5f5f5',
        fontFamily: 'open-sans, sans-serif',
        lineHeight: '1.8rem',
        fontSize: '1.1rem',
        textShadow: '1px 1px 4px rgba(0,0,0,0.8)'
    };

    const innerpageStyle = {
        padding: '2rem',
        borderRadius: '10px',
        maxWidth: '700px',
        margin: '0 auto',
        zIndex: 2
    };

    const buttonStyle2 = { 
        fontFamily: 'open sans,serif', 
        color: '#e6a64c', 
        backgroundColor: '#FFFFFFFF', 
        borderColor: '#e6a64c', 
        borderWidth: '1px',
        borderRadius: '6px', 
        fontSize: '14px', 
        padding: '0.4rem',
        marginTop: '2rem',
        cursor: 'pointer'
    };

    const scrollToFeatured = () => {
        const featuredSection = document.getElementById('featured-courses');
        if (featuredSection) {
            featuredSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div>
            <div style={pageStyle}>
                <div className="absolute inset-0 bg-black/50 z-1"></div>
                <div style={innerpageStyle}>
                    <div style={headingStyle} className="animate-text-load">Vedic Scripture & Philosophy</div>
                    <p style={subtitleStyle} className="animate-text-load [animation-delay:400ms] opacity-0">Deepen your spiritual understanding through authorized systematic study of Vedic texts, designed to nurture character, values, and profound scriptural realization.</p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
                        <button style={buttonStyle} onClick={scrollToFeatured}>Browse Vedic Courses</button>
                        <Link to='/dashboard'>
                            <button style={buttonStyle}>Go to Dashboard</button>
                        </Link>
                    </div>
                </div>
            </div>

            <div id='featured-courses' style={{ textAlign: 'center', margin: '5rem 2rem' }}>
                <FadeUp>
                    <h2 className="text-3xl font-bold font-serif mb-8 text-gray-800">Our Vedic Courses</h2>
                </FadeUp>

                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2rem' }}>
                    {isLoading ? (
                        /* Loading Spinner State */
                        <div className="flex flex-col items-center justify-center py-12 gap-3 w-full">
                            <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-500 text-sm font-medium">Fetching Vedic courses...</p>
                        </div>
                    ) : courses.length === 0 ? (
                        <p className="text-gray-600 text-lg">No Vedic courses available yet. Admin can add courses from the Admin Portal.</p>
                    ) : (
                        courses.map(course => (
                            <FadeUp key={course._id}>
                                <CourseCard 
                                    imageUrl={course.imgUrl} 
                                    title={course.title} 
                                    price={course.price} 
                                    courseId={course._id} 
                                />
                            </FadeUp>
                        ))
                    )}
                </div>

                <FadeUp>
                    <Link to='/' style={{ textDecoration: 'none' }}>
                        <button style={buttonStyle2}>View All Categories</button>
                    </Link>
                </FadeUp>
            </div>

            <div style={{ textAlign: 'center', margin: '4rem 2rem' }}>
                <strong style={{ fontFamily: 'Merryweather, serif', fontStyle: 'italic', fontSize: '2rem', color: '#565D6DFF' }}>
                    <FadeUp>
                        "This system of Bhagavad-gita is not a new thing. It is eternal."
                    </FadeUp>
                </strong>

                <FadeUp>
                    <p style={{ fontFamily: 'Merryweather', color: '#565D6DFF', marginTop: '1rem' }}>- A. C. Bhaktivedanta Swami Prabhupada</p>
                </FadeUp>
            </div>
        </div>
    );
}