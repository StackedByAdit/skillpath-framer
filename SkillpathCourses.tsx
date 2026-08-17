import * as React from "react"
import { useState, useEffect } from "react"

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

export default function SkillpathCourses(props: Props) {
    return (
        <section>
            <h2>Explore Courses</h2>
        </section>
    )
}
