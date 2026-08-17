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

    useEffect(() => {
        fetchCourses()
    }, [fetchCourses])

    return (
        <section>
            <h2>Explore Courses</h2>
            {coursesStatus === "loading" && <p>Loading courses...</p>}
            {coursesStatus === "error" && (
                <div>
                    <p>Failed to load courses</p>
                    <button onClick={fetchCourses}>Retry</button>
                </div>
            )}
            {coursesStatus === "success" && (
                <div>
                    {courses.map((course) => (
                        <div key={course.mangoId || course.courseCode}>
                            <h3>{course.courseName}</h3>
                            <p>{course.description}</p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}
