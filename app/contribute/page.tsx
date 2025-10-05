import { Button } from "@/components/ui/button"
export default function ContributePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-extrabold text-foreground mb-4">Contribute</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Help us build the most comprehensive archive of near-death experiences
        </p>

        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Ways to Contribute</h2>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Share NDE Videos:</strong> Know of NDE accounts that aren't in our database? Submit them for
                  inclusion.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Improve Transcriptions:</strong> Help us improve the accuracy of video transcriptions and
                  timestamps.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Code Contributions:</strong> Contribute to our open-source tools and infrastructure on GitHub.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Financial Support:</strong> Help us maintain and expand our services through donations.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>
                  <strong>Research Collaboration:</strong> Partner with us on academic research projects.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t">
            <p className="text-muted-foreground mb-4">
              Interested in contributing? Get in touch with us to learn more.
            </p>
            <Button className="bg-accent hover:bg-accent/90 text-white">Contact Us</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
