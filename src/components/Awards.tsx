import { Trophy, Users } from "lucide-react";
import { awards, leadership } from "@/data/awards";

const Awards = () => {
  return (
    <section id="awards" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Awards & Leadership</h2>
          <p className="text-muted-foreground text-center mb-12">Recognition & Community Involvement</p>
          
          <div className="mx-auto max-w-5xl space-y-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Trophy className="text-primary" size={28} />
                Awards & Honors
              </h3>
              <div className="space-y-7">
                {awards.map((award, index) => (
                  <article key={index} className="flex items-start gap-5">
                    {award.certificateImage && award.certificateUrl ? (
                      <a
                        href={award.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group shrink-0"
                        aria-label={`View ${award.title} certificate`}
                      >
                        <img
                          src={award.certificateImage}
                          alt={`${award.title} certificate preview`}
                          className="h-16 w-20 rounded-lg object-cover shadow-sm transition-transform group-hover:scale-105"
                        />
                      </a>
                    ) : (
                      <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary ${award.color}`}>
                        <award.icon size={30} />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="text-lg font-semibold text-foreground md:text-xl">{award.title}</h4>
                      <p className="mt-1 text-foreground/80 md:text-lg">{award.organization}</p>
                      {award.year && (
                        <p className="mt-1 text-muted-foreground md:text-lg">{award.year}</p>
                      )}
                      {award.certificateUrl && (
                        <a
                          href={award.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
                        >
                          View certificate
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Users className="text-primary" size={28} />
                Leadership
              </h3>
              <div className="space-y-7">
                {leadership.map((role, index) => (
                  <article key={index} className="flex items-start gap-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                      <role.icon size={30} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-lg font-semibold text-foreground md:text-xl">{role.title}</h4>
                      <p className="mt-1 text-foreground/80 md:text-lg">{role.organization}</p>
                      <p className="mt-1 text-muted-foreground md:text-lg">{role.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
