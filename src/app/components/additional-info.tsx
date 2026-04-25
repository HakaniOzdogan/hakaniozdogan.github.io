import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import type { RESUME_DATA } from "@/data/resume-data";

interface AdditionalInfoProps {
  languages?: typeof RESUME_DATA.languages;
  interests?: typeof RESUME_DATA.interests;
  activities?: typeof RESUME_DATA.activities;
}

function BadgeList({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="flex list-none flex-wrap gap-1 p-0">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="secondary" className="print:text-[10px]">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

export function AdditionalInfo({
  languages = [],
  interests = [],
  activities = [],
}: AdditionalInfoProps) {
  if (
    languages.length === 0 &&
    interests.length === 0 &&
    activities.length === 0
  ) {
    return null;
  }

  return (
    <Section>
      <h2 className="text-xl font-bold" id="additional-info">
        Ek Bilgiler
      </h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 print:grid-cols-3 print:gap-2">
        {languages.length > 0 && (
          <Card className="border p-3">
            <CardContent>
              <h3 className="mb-2 font-semibold leading-none">Yabancı Dil</h3>
              <BadgeList items={languages} />
            </CardContent>
          </Card>
        )}

        {interests.length > 0 && (
          <Card className="border p-3">
            <CardContent>
              <h3 className="mb-2 font-semibold leading-none">İlgi Alanları</h3>
              <BadgeList items={interests} />
            </CardContent>
          </Card>
        )}

        {activities.length > 0 && (
          <Card className="border p-3 md:col-span-2 print:col-span-1">
            <CardContent>
              <h3 className="mb-2 font-semibold leading-none">
                Topluluk / Sosyal Aktivite
              </h3>
              <ul className="space-y-1 text-sm text-foreground/80 print:text-[10px]">
                {activities.map((activity) => (
                  <li key={`${activity.organization}-${activity.role}`}>
                    <span className="font-medium text-foreground">
                      {activity.organization}
                    </span>
                    {" - "}
                    {activity.role}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </Section>
  );
}
