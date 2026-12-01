import { WorkPosts } from 'app/components/work'
import { BlogPosts } from 'app/components/posts'
import Link from 'next/link'
export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        About Me
      </h1>
      <p className="mb-4">
        {`M2 student at Grenoble INP–Ensimag, specialising in Applied AI and Interactive Systems, with extensive professional experience in software engineering. Experienced in building scalable full-stack applications, backend systems and cloud-based solutions. Currently developing expertise in machine learning and AI through academic research and practical projects. Seeking a six-month, full-time internship starting February 2027.`}
      </p>
        <Link
            key='cv'
            className="flex flex-col space-y-1 mb-4"
            href='https://drive.google.com/file/d/1VnxV8kNWywznXI9mmX4UefyfFcuBoVOZ/view'
        >
            {/*<div className="w-full flex flex-col md:flex-row space-x-0 md:space-x-2">*/}
            {/*    <p className="text-neutral-900 dark:text-neutral-100 tracking-tight">*/}
            {/*        Download CV ↓*/}
            {/*    </p>*/}
            {/*</div>*/}
        </Link>
        <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
            Work Experience
        </h1>
      <div className="my-8">
        <WorkPosts />
      </div>
        <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
            Projects
        </h1>
        <div className="my-8">
            <BlogPosts />
        </div>

    </section>
  )
}
