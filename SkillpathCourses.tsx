import * as React from "react"
import { useState, useEffect, useCallback } from "react"
import { addPropertyControls, ControlType } from "framer"

interface Course {
    courseName: string
    courseCode: string
    description: string
    mainCategory: string
    shortCourse: string
    courseType: string
    pricePaise: number
    priceUsdCents: number
    mangoId: string
    refundable: boolean
}

type CountryCode = "IN" | "US"
type LoadingStatus = "idle" | "loading" | "error" | "success"

interface Props {
    accentColor?: string
    gridGap?: number
}

const BASE_URL = "https://syncsphere-hiv6.onrender.com"
const COURSE_DATA_URL = `${BASE_URL}/assignment/course-data`
const COUNTRY_CODE_URL = `${BASE_URL}/assignment/country-code`

function formatPrice(course: Course, country: CountryCode): string {
    if (country === "IN") {
        const rupees = course.pricePaise / 100
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(rupees)
    }

    const dollars = course.priceUsdCents / 100
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(dollars)
}

export default function SkillpathCourses({
    accentColor = "#4f46e5",
    gridGap = 24,
}: Props) {
    const [coursesStatus, setCoursesStatus] = useState<LoadingStatus>("idle")
    const [courses, setCourses] = useState<Course[]>([])

    const [countryStatus, setCountryStatus] = useState<LoadingStatus>("idle")
    const [countryCode, setCountryCode] = useState<CountryCode>("US")

    const fetchCourses = useCallback(async () => {
        setCoursesStatus("loading")
        try {
            const res = await fetch(COURSE_DATA_URL, { method: "GET" })
            if (!res.ok) {
                throw new Error(`Server returned HTTP ${res.status}`)
            }
            const data: Course[] = await res.json()
            setCourses(Array.isArray(data) ? data : [])
            setCoursesStatus("success")
        } catch {
            setCoursesStatus("error")
        }
    }, [])

    const fetchCountry = useCallback(async () => {
        setCountryStatus("loading")
        try {
            const res = await fetch(COUNTRY_CODE_URL, { method: "GET" })
            if (!res.ok) {
                throw new Error(`Server returned HTTP ${res.status}`)
            }
            const data = await res.json()
            if (data.country_code === "IN" || data.country_code === "US") {
                setCountryCode(data.country_code)
                setCountryStatus("success")
            } else {
                throw new Error("Invalid country payload")
            }
        } catch {
            setCountryCode("US")
            setCountryStatus("error")
        }
    }, [])

    useEffect(() => {
        fetchCourses()
        fetchCountry()
    }, [fetchCourses, fetchCountry])

    return (
        <section
            className="sp-section"
            style={
                {
                    "--sp-accent": accentColor,
                    "--sp-gap": `${gridGap}px`,
                } as React.CSSProperties
            }
        >
            <style>{`
                .sp-section {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 48px 24px;
                    box-sizing: border-box;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    color: #0f172a;
                }
                .sp-header {
                    margin-bottom: 32px;
                }
                .sp-eyebrow {
                    font-size: 13px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                    color: var(--sp-accent);
                    margin-bottom: 8px;
                }
                .sp-title {
                    font-size: 32px;
                    font-weight: 800;
                    letter-spacing: -0.02em;
                    margin: 0 0 10px 0;
                    color: #0f172a;
                }
                .sp-subtitle {
                    font-size: 16px;
                    color: #64748b;
                    margin: 0;
                    line-height: 1.5;
                }
                .sp-country-alert {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    padding: 10px 16px;
                    margin-bottom: 24px;
                    font-size: 13px;
                    color: #475569;
                }
                .sp-country-btn {
                    background: none;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    padding: 4px 10px;
                    font-size: 12px;
                    font-weight: 600;
                    color: var(--sp-accent);
                    cursor: pointer;
                    transition: all 0.15s ease;
                }
                .sp-country-btn:hover {
                    background: #ffffff;
                    border-color: var(--sp-accent);
                }
                .sp-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: var(--sp-gap);
                    width: 100%;
                }
                @media (max-width: 960px) {
                    .sp-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (max-width: 600px) {
                    .sp-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .sp-card {
                    background: #ffffff;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }
                .sp-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px -5px rgba(0,0,0,0.08);
                }
                .sp-card-top {
                    margin-bottom: 20px;
                }
                .sp-badge {
                    display: inline-block;
                    font-size: 11px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    background: #f1f5f9;
                    color: #475569;
                    padding: 4px 8px;
                    border-radius: 4px;
                    margin-bottom: 12px;
                }
                .sp-card-name {
                    font-size: 18px;
                    font-weight: 700;
                    color: #0f172a;
                    margin: 0 0 8px 0;
                    line-height: 1.35;
                }
                .sp-card-desc {
                    font-size: 14px;
                    color: #64748b;
                    line-height: 1.5;
                    margin: 0;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .sp-card-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding-top: 16px;
                    border-top: 1px solid #f1f5f9;
                }
                .sp-price {
                    font-size: 20px;
                    font-weight: 800;
                    color: var(--sp-accent);
                    letter-spacing: -0.01em;
                }
                .sp-enroll-btn {
                    background: var(--sp-accent);
                    color: #ffffff;
                    border: none;
                    border-radius: 6px;
                    padding: 8px 14px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: opacity 0.15s ease;
                }
                .sp-enroll-btn:hover {
                    opacity: 0.9;
                }
                .sp-status-box {
                    background: #ffffff;
                    border: 1px dashed #cbd5e1;
                    border-radius: 12px;
                    padding: 48px 24px;
                    text-align: center;
                }
                .sp-status-title {
                    font-size: 18px;
                    font-weight: 700;
                    color: #1e293b;
                    margin: 0 0 8px 0;
                }
                .sp-status-desc {
                    font-size: 14px;
                    color: #64748b;
                    margin: 0 0 20px 0;
                }
                .sp-retry-btn {
                    background: var(--sp-accent);
                    color: #ffffff;
                    border: none;
                    border-radius: 8px;
                    padding: 10px 20px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: opacity 0.15s ease;
                }
                .sp-retry-btn:hover {
                    opacity: 0.9;
                }
                .sp-skeleton {
                    background: #f1f5f9;
                    background-image: linear-gradient(90deg, #f1f5f9 0px, #e2e8f0 40px, #f1f5f9 80px);
                    background-size: 600px;
                    animation: sp-shimmer 1.5s infinite linear;
                    border-radius: 4px;
                }
                @keyframes sp-shimmer {
                    0% { background-position: -200px 0; }
                    100% { background-position: 400px 0; }
                }
                .sp-skeleton-badge { width: 60px; height: 16px; margin-bottom: 12px; }
                .sp-skeleton-title { width: 85%; height: 22px; margin-bottom: 12px; }
                .sp-skeleton-desc-1 { width: 100%; height: 14px; margin-bottom: 6px; }
                .sp-skeleton-desc-2 { width: 70%; height: 14px; margin-bottom: 24px; }
                .sp-skeleton-price { width: 70px; height: 24px; }
                .sp-skeleton-btn { width: 80px; height: 32px; border-radius: 6px; }
            `}</style>

            <div className="sp-header">
                <div className="sp-eyebrow">Curated Catalog</div>
                <h2 className="sp-title">Explore Courses</h2>
                <p className="sp-subtitle">
                    Master practical real-world skills with expert-led structured paths.
                </p>
            </div>

            {coursesStatus === "loading" && (
                <div className="sp-grid">
                    {[1, 2, 3, 4, 5, 6].map((key) => (
                        <div key={key} className="sp-card">
                            <div className="sp-card-top">
                                <div className="sp-skeleton sp-skeleton-badge" />
                                <div className="sp-skeleton sp-skeleton-title" />
                                <div className="sp-skeleton sp-skeleton-desc-1" />
                                <div className="sp-skeleton sp-skeleton-desc-2" />
                            </div>
                            <div className="sp-card-footer">
                                <div className="sp-skeleton sp-skeleton-price" />
                                <div className="sp-skeleton sp-skeleton-btn" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {coursesStatus === "error" && (
                <div className="sp-status-box">
                    <h3 className="sp-status-title">Unable to Load Courses</h3>
                    <p className="sp-status-desc">
                        We encountered an issue fetching the course catalog. Please try again.
                    </p>
                    <button className="sp-retry-btn" onClick={fetchCourses}>
                        Retry Loading
                    </button>
                </div>
            )}

            {coursesStatus === "success" && courses.length === 0 && (
                <div className="sp-status-box">
                    <h3 className="sp-status-title">No Courses Available</h3>
                    <p className="sp-status-desc">
                        There are currently no active courses in this catalog.
                    </p>
                    <button className="sp-retry-btn" onClick={fetchCourses}>
                        Check Again
                    </button>
                </div>
            )}

            {coursesStatus === "success" && courses.length > 0 && (
                <>
                    {countryStatus === "error" && (
                        <div className="sp-country-alert">
                            <span>Showing USD — pricing may vary by region.</span>
                            <button
                                className="sp-country-btn"
                                onClick={fetchCountry}
                                title="Re-detect local currency"
                            >
                                ↻ Re-detect Currency
                            </button>
                        </div>
                    )}

                    <div className="sp-grid">
                        {courses.map((course) => (
                            <article
                                key={course.mangoId || course.courseCode}
                                className="sp-card"
                            >
                                <div className="sp-card-top">
                                    <span className="sp-badge">
                                        {course.courseType || "Standard"}
                                    </span>
                                    <h3 className="sp-card-name">
                                        {course.courseName}
                                    </h3>
                                    <p className="sp-card-desc">
                                        {course.description}
                                    </p>
                                </div>
                                <div className="sp-card-footer">
                                    <span className="sp-price">
                                        {formatPrice(course, countryCode)}
                                    </span>
                                    <button className="sp-enroll-btn">
                                        Enroll Now
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </section>
    )
}

addPropertyControls(SkillpathCourses, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: "#4f46e5",
    },
    gridGap: {
        type: ControlType.Number,
        title: "Grid Gap",
        defaultValue: 24,
        min: 12,
        max: 48,
        step: 4,
        unit: "px",
    },
})
