"use client";
import Image from "next/image";
import { Github, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { NeoBrutalism, nb } from "@/components/ui/neo-brutalism";

export type ClubLeadCardData = {
  userid: string;
  name: string;
  quote: string;
  imageUrl: string;
  github: string;
  linkedin: string;
  instagram: string;
};

type ClubLeadCardProps = {
  role?: "club lead" | "club co-lead";
  label?: string;
  member?: ClubLeadCardData;
  compact?: boolean;
};

export default function ClubLeadCard({
  role = "club lead",
  label = "CLUB LEAD",
  member,
  compact = false,
}: ClubLeadCardProps) {
  const [clubLead, setClubLead] = useState<ClubLeadCardData | null>(
    member ?? null,
  );
  const [loading, setLoading] = useState(!member);
  const router = useRouter();

  useEffect(() => {
    if (member) {
      setClubLead(member);
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const fetchClubLead = async () => {
      try {
        const { data, error } = await supabase
          .from("team_members")
          .select(
            `
            userid,
           
            instagram,
            bio,
            thought,
            users (
              name,
              profile_links,
              image_url
            )
          `,
          )
          .eq("club role", role)
          .single();

        if (error) {
          console.error(`Error fetching ${role}:`, error);
          return;
        }

        if (data) {
          const user = Array.isArray(data.users) ? data.users[0] : data.users;
          setClubLead({
            name: user?.name || label,
            quote: data.thought || "Building communities, one event at a time",
            imageUrl: user?.image_url || "/placeholder.png",
            github: user?.profile_links?.github || "https://github.com/",
            linkedin: user?.profile_links?.linkedin || "https://linkedin.com/",
            instagram: data.instagram || "https://instagram.com/",
            userid: data.userid,
          });
        }
      } catch (error) {
        console.error(`Error in fetchClubLead (${role}):`, error);
      } finally {
        setLoading(false);
      }
    };

    fetchClubLead();
  }, [role, label, member]);

  if (loading) {
    return (
      <div className="relative w-full max-w-5xl mx-auto">
        <div className="text-center py-8">
          <div className="text-xl font-black animate-pulse">Loading...</div>
        </div>
      </div>
    );
  }

  if (!clubLead) {
    return null;
  }

  const handleCardClick = () => {
    router.push(`/team/profile/${clubLead.userid}`);
  };

  const handleSocialClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className={
        compact
          ? "relative w-full h-full"
          : "relative w-full max-w-5xl mx-auto"
      }
    >
      <NeoBrutalism
        border={4}
        shadow="xl"
        onClick={handleCardClick}
        className={
          compact
            ? "relative bg-white p-5 sm:p-7 flex flex-col items-center gap-6 w-full h-full min-w-0 group cursor-pointer"
            : "relative bg-white p-6 sm:p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8 sm:gap-10 md:gap-16 w-full group cursor-pointer"
        }
      >
        {/* Arrow indicator - Top Right */}
        <div
          className={nb({
            border: 2,
            shadow: "xs",
            rounded: "full",
            className:
              "absolute top-3 right-3 sm:top-4 sm:right-4 bg-white p-1.5 sm:p-2 opacity-90 group-hover:opacity-100 transition-opacity z-20",
          })}
        >
          <ArrowUpRight
            className="w-4 h-4 sm:w-5 sm:h-5 text-gray-800"
            strokeWidth={2.5}
          />
        </div>

        {/* Photo Section */}
        <div className="relative shrink-0 flex justify-center w-full md:w-auto">
          {/* Role Label */}
          <NeoBrutalism
            border={3}
            shadow="md"
            className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 px-3 py-1.5 sm:px-4 sm:py-2 z-10 -rotate-6 bg-[#FFD23D]"
          >
            <span className="text-xs sm:text-sm font-black tracking-tight uppercase">
              {label}
            </span>
          </NeoBrutalism>

          {/* Photo */}
          <div
            className={
              compact
                ? "drop-shadow-2xl w-[180px] h-[235px] sm:w-[200px] sm:h-[260px] bg-white relative rounded-lg overflow-hidden border-2 border-gray-200"
                : "drop-shadow-2xl w-[200px] h-[260px] sm:w-[220px] sm:h-[280px] md:w-[260px] md:h-80 bg-white relative rounded-lg overflow-hidden border-2 border-gray-200"
            }
          >
            <Image
              src={clubLead.imageUrl}
              alt={clubLead.name}
              fill
              className="object-cover "
            />
          </div>
        </div>

        {/* Right Content */}
        <div
          className={
            compact
              ? "flex-1 flex flex-col justify-center w-full min-w-0"
              : "flex-1 flex flex-col w-full min-w-0"
          }
        >
          <div className="flex flex-col gap-6">
            {/* Name */}
            <div className={compact ? "text-center" : "text-center md:text-left"}>
              <h3
                className={
                  compact
                    ? "text-3xl sm:text-4xl font-black tracking-tighter leading-tight break-words line-clamp-2"
                    : "text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-none break-words"
                }
              >
                {clubLead.name}
              </h3>
            </div>

            {/* Quote */}
            <div className={compact ? "text-center relative" : "text-center md:text-left relative"}>
              <p
                className={
                  compact
                    ? "text-base sm:text-lg font-medium text-neutral-800 italic leading-relaxed break-words line-clamp-4"
                    : "text-lg md:text-xl font-medium text-neutral-800 italic leading-relaxed pr-8 break-words"
                }
              >
                &quot;{clubLead.quote}&quot;
              </p>
            </div>

            {/* Social Icons */}
            <div className={compact ? "flex items-center justify-center gap-3 mt-2" : "flex items-center justify-center md:justify-start gap-3 mt-2"}>
              <Link
                href={clubLead.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialClick}
                className="text-black hover:text-white transition-all duration-300 bg-gray-100 hover:bg-black p-2 rounded-full border border-black/10 hover:border-black shadow-sm"
              >
                <Github className="w-5 h-5" strokeWidth={2} />
              </Link>

              <Link
                href={clubLead.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialClick}
                className="text-black hover:text-white transition-all duration-300 bg-gray-100 hover:bg-[#0077b5] p-2 rounded-full border border-black/10 hover:border-[#0077b5] shadow-sm"
              >
                <Linkedin className="w-5 h-5" strokeWidth={2} />
              </Link>
              <Link
                href={clubLead.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialClick}
                className="text-black hover:text-white transition-all duration-300 bg-gray-100 hover:bg-linear-to-tr hover:from-[#feda75] hover:via-[#fa7e1e] hover:to-[#d62976] p-2 rounded-full border border-black/10 hover:border-[#d62976] shadow-sm"
              >
                <Instagram className="w-5 h-5" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>

        {/* Quote Mark */}
        <div
          className={
            compact
              ? "absolute bottom-1 right-3 opacity-100 pointer-events-none"
              : "absolute bottom-2 right-4 md:bottom-4 md:right-8 opacity-100"
          }
        >
          <span
            className={
              compact
                ? "text-black text-5xl font-black leading-none"
                : "text-black text-6xl md:text-8xl font-black leading-none"
            }
          >
            &rdquo;
          </span>
        </div>
      </NeoBrutalism>
    </div>
  );
}
