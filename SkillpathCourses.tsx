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

export default function SkillpathCourses(props: Props) {
    return (
        <section>
            <h2>Explore Courses</h2>
        </section>
    )
}
