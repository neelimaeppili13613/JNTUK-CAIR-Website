import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getSectionsByGroup, type PageSection } from "@/api/public";

interface SectionContextValue {
  sections: Record<string, Record<string, any>>;
  loading: boolean;
}

const SectionContext = createContext<SectionContextValue>({
  sections: {},
  loading: true,
});

export function SectionProvider({ children }: { children: ReactNode }) {
  const [sections, setSections] = useState<Record<string, Record<string, any>>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [homeRes, globalRes, contactRes] = await Promise.all([
          getSectionsByGroup("home"),
          getSectionsByGroup("global"),
          getSectionsByGroup("contact"),
        ]);

        const map: Record<string, Record<string, any>> = {};
        const allSections = [...homeRes.data, ...globalRes.data, ...contactRes.data];
        for (const s of allSections) {
          map[s.section_key] = s.content;
        }
        setSections(map);
      } catch (error) {
        console.error("Failed to load page sections:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  return (
    <SectionContext.Provider value={{ sections, loading }}>
      {children}
    </SectionContext.Provider>
  );
}

export function useSection(key: string): Record<string, any> | null {
  const { sections } = useContext(SectionContext);
  return sections[key] || null;
}
