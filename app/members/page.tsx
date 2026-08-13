"use client";

import Image from "next/image";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, User, Cake, MapPin, Swords, Ruler, ScrollText, CalendarDays } from "lucide-react";
import ProfileField from "./_components/profile-field/ProfileField";
import { MEMBERS } from "@/data/members/members";

const MemberPage = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const selectedMember = MEMBERS[selectedIndex];

  const goToMember = (nextIndex: number) => {
    if (nextIndex === selectedIndex) return;
    setIsVisible(false);
    setTimeout(() => {
      setSelectedIndex(nextIndex);
      setIsVisible(true);
    }, 200);
  };

  const goToPrevious = () => {
    const nextIndex = (selectedIndex - 1 + MEMBERS.length) % MEMBERS.length;
    goToMember(nextIndex);
  };

  const goToNext = () => {
    const nextIndex = (selectedIndex + 1) % MEMBERS.length;
    goToMember(nextIndex);
  };

  return (
    <div className="relative flex flex-col w-full bg-white dark:bg-zinc-900 pb-6">
      <div className="relative w-full aspect-21/6 overflow-hidden">
        <Image src={selectedMember.banner ?? ""} fill alt={selectedMember.name} className="object-cover" />
      </div>
      <div className="relative flex flex-col gap-10 w-full bg-white dark:bg-zinc-900 px-50 pt-10">
        <div className="flex flex-row items-center justify-center gap-6 mb-10">
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous member"
            className="text-3xl font-bold text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <ChevronLeft className="size-10" />
          </button>
          <div
            className={`flex flex-col items-center transition-all duration-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            <h2 className="text-5xl font-bold capitalize text-center text-zinc-800 dark:text-white mb-4">
              {selectedMember?.nickname}
            </h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400">{selectedMember?.race}</p>
          </div>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next member"
            className="text-3xl font-bold text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <ChevronRight className="size-10" />
          </button>
        </div>
        <div
          className={`flex flex-row gap-8 transition-all duration-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="w-200 flex-1 aspect-square overflow-hidden rounded-4xl">
            <Image
              src={selectedMember.image}
              width={700}
              height={700}
              className="w-full h-full object-cover"
              alt={selectedMember.name}
            />
          </div>
          <div className="flex-1 bg-zinc-100 dark:bg-zinc-300 rounded-2xl p-4 flex flex-col gap-3 text-zinc-800">
            <ProfileField icon={User} title="Name" value={selectedMember.name} />
            <ProfileField icon={Cake} title="Age" value={selectedMember.age} />
            <ProfileField icon={CalendarDays} title="Birthday" value={selectedMember.birthday} />
            <ProfileField icon={MapPin} title="Race" value={selectedMember.race} />
            <ProfileField icon={Swords} title="Weapon" value={selectedMember.weapon} />
            <ProfileField icon={Ruler} title="height" value={selectedMember.height} />
            <ProfileField icon={ScrollText} title="Background" value={selectedMember.background} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-5xl font-semibold grenze-gotisch-regular">Lore</h2>
          {selectedMember.lore?.length ? (
            selectedMember.lore.map((chapter) => {
              return (
                <div
                  key={chapter.title}
                  className={`p-4 bg-zinc-100 dark:bg-zinc-300 rounded-2xl transition-all duration-200 grenze-gotisch-regular ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <h2 className="text-2xl font-semibold mb-4">{chapter.title}</h2>

                  <pre className="text-wrap grenze-gotisch-regular">{chapter.content}</pre>
                </div>
              );
            })
          ) : (
            <div
              key={selectedMember.name}
              className={`p-4 bg-zinc-100 dark:bg-zinc-300 rounded-2xl transition-all duration-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
            >
              Updating...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberPage;
