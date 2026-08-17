import * as React from "react"
import { useState, useEffect, useCallback } from "react"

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
        <section>
            <h2>Explore Courses</h2>
            {countryStatus === "error" && (
                <div>
                    <span>Showing USD — pricing may vary by region.</span>
                    <button onClick={fetchCountry}>Re-detect</button>
                </div>
            )}
            {coursesStatus === "loading" && <p>Loading courses...</p>}
            {coursesStatus === "error" && (
                <div>
                    <p>Failed to load courses</p>
                    <button onClick={fetchCourses}>Retry</button>
                </div>
            )}
            {coursesStatus === "success" && courses.length === 0 && (
                <div>
                    <p>No courses available.</p>
                </div>
            )}
            {coursesStatus === "success" && courses.length > 0 && (
                <div>
                    {courses.map((course) => (
                        <div key={course.mangoId || course.courseCode}>
                            <span>{course.courseType || "Standard"}</span>
                            <h3>{course.courseName}</h3>
                            <p>{course.description}</p>
                            <span>{formatPrice(course, countryCode)}</span>
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}
