import { education } from "@/data/education";

const Education = () => (
  <section id="education" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-4xl font-bold">Education</h2>

        <div className="space-y-8">
          {education.map((item) => (
            <article key={item.institution} className="flex items-start gap-6">
              <img
                src={item.logo}
                alt={`${item.institution} logo`}
                className="h-[5.5rem] w-[5.5rem] shrink-0 rounded-2xl object-cover"
              />
              <div className="min-w-0">
                <h3 className="text-xl font-semibold text-foreground md:text-2xl">
                  {item.institution}
                </h3>
                <p className="mt-1 text-lg text-foreground/80 md:text-xl">{item.degree}</p>
                <p className="mt-2 text-muted-foreground md:text-lg">
                  {item.duration} <span className="mx-2">·</span> GPA {item.gpa}
                </p>
                {item.coursework && (
                  <div className="mt-3">
                    <p className="mb-2 text-sm font-medium text-muted-foreground">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Education;
