"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  GridStation,
  PartnerModelConfig,
  SiteContent,
  StationFormatConfig,
} from "@/lib/siteContentSchema";
import {
  ColorField,
  ImagePickerField,
  NumberField,
  SectionCard,
  StringListEditor,
  TextField,
  TextareaField,
} from "@/components/admin/AdminFormControls";

interface EditorProps {
  content: SiteContent;
  onChange: (next: SiteContent) => void;
  assets: string[];
  onAssetUploaded: (url: string) => void;
}

export function HomePageEditor({
  content,
  onChange,
  assets,
  onAssetUploaded,
}: EditorProps) {
  const { home } = content;
  const updateHome = (patch: Partial<SiteContent["home"]>) =>
    onChange({ ...content, home: { ...home, ...patch } });

  const addStation = () => {
    const newStation: GridStation = {
      id: `station_${Date.now()}`,
      name: "EVION New Hub",
      city: "New City",
      highway: "NH-66 Corridor",
      power: "30-120kW DC",
      guns: "2 / 2 Guns Online",
      address: "Main Highway Junction, Kerala",
      mapQuery: "Kochi, Kerala",
      lat: 10.0,
      lng: 76.3,
      status: "UPCOMING",
      openingMonth: "Q2 2027",
    };
    updateHome({
      findEvion: {
        ...home.findEvion,
        stations: [...home.findEvion.stations, newStation],
      },
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Hero Section">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Headline Line 1"
            value={home.heroLine1}
            onChange={(v) => updateHome({ heroLine1: v })}
          />
          <TextField
            label="Headline Line 2"
            value={home.heroLine2}
            onChange={(v) => updateHome({ heroLine2: v })}
          />
          <TextField
            label="Headline Line 3"
            value={home.heroLine3}
            onChange={(v) => updateHome({ heroLine3: v })}
          />
          <TextField
            label="Cutout Tag 1"
            value={home.heroCutout1}
            onChange={(v) => updateHome({ heroCutout1: v })}
          />
          <TextField
            label="Cutout Tag 2"
            value={home.heroCutout2}
            onChange={(v) => updateHome({ heroCutout2: v })}
          />
          <TextField
            label="Desktop CTA Button"
            value={home.heroApplyDesktopLabel}
            onChange={(v) => updateHome({ heroApplyDesktopLabel: v })}
          />
          <TextField
            label="Mobile CTA Button"
            value={home.heroApplyMobileLabel}
            onChange={(v) => updateHome({ heroApplyMobileLabel: v })}
          />
          <TextField
            label="Quick Link 1"
            value={home.heroLink1Label}
            onChange={(v) => updateHome({ heroLink1Label: v })}
          />
          <TextField
            label="Quick Link 2"
            value={home.heroLink2Label}
            onChange={(v) => updateHome({ heroLink2Label: v })}
          />
        </div>
        <ImagePickerField
          label="Hero Station Image"
          value={home.heroImageUrl}
          onChange={(v) => updateHome({ heroImageUrl: v })}
          availableAssets={assets}
          onUploaded={onAssetUploaded}
        />
      </SectionCard>

      <SectionCard title="Why EVION & What We Do">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <TextField
              label="Why EVION Heading"
              value={home.whyEvion.heading}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, heading: v } })
              }
            />
            <TextareaField
              label="Why EVION Paragraph"
              rows={4}
              value={home.whyEvion.paragraph}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, paragraph: v } })
              }
            />
            <TextField
              label="Why EVION Link 1"
              value={home.whyEvion.link1Label}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, link1Label: v } })
              }
            />
            <TextField
              label="Why EVION Link 2"
              value={home.whyEvion.link2Label}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, link2Label: v } })
              }
            />
            <TextField
              label="Why EVION Link 3"
              value={home.whyEvion.link3Label || ""}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, link3Label: v } })
              }
            />
            <TextField
              label="Why EVION Link 4"
              value={home.whyEvion.link4Label || ""}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, link4Label: v } })
              }
            />
            <ImagePickerField
              label="Why EVION Landmark Backdrop"
              value={home.whyEvion.imageUrl}
              onChange={(v) =>
                updateHome({ whyEvion: { ...home.whyEvion, imageUrl: v } })
              }
              availableAssets={assets}
              onUploaded={onAssetUploaded}
            />
          </div>

          <div className="space-y-4">
            <TextField
              label="What We Do Heading"
              value={home.whatWeDo.heading}
              onChange={(v) =>
                updateHome({ whatWeDo: { ...home.whatWeDo, heading: v } })
              }
            />
            <TextareaField
              label="What We Do Paragraph"
              rows={4}
              value={home.whatWeDo.paragraph}
              onChange={(v) =>
                updateHome({ whatWeDo: { ...home.whatWeDo, paragraph: v } })
              }
            />
            <TextField
              label="What We Do Link 1"
              value={home.whatWeDo.link1Label}
              onChange={(v) =>
                updateHome({ whatWeDo: { ...home.whatWeDo, link1Label: v } })
              }
            />
            <TextField
              label="What We Do Link 2"
              value={home.whatWeDo.link2Label}
              onChange={(v) =>
                updateHome({ whatWeDo: { ...home.whatWeDo, link2Label: v } })
              }
            />
            <ImagePickerField
              label="What We Do Landmark Backdrop"
              value={home.whatWeDo.imageUrl}
              onChange={(v) =>
                updateHome({ whatWeDo: { ...home.whatWeDo, imageUrl: v } })
              }
              availableAssets={assets}
              onUploaded={onAssetUploaded}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="6-Card Stats & Promise Mosaic">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
            <div className="text-xs font-bold uppercase text-[#0086a8]">Card 1 (Turquoise Wide)</div>
            <TextField
              label="Title"
              value={home.mosaic.card1Title}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card1Title: v } })}
            />
            <TextField
              label="Subtitle"
              value={home.mosaic.card1Subtitle}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card1Subtitle: v } })}
            />
            <ImagePickerField
              label="Backdrop Texture Photo"
              value={home.mosaic.card1ImageUrl}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card1ImageUrl: v } })}
              availableAssets={assets}
              onUploaded={onAssetUploaded}
            />
          </div>

          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
            <div className="text-xs font-bold uppercase text-[#0086a8]">Card 4 (Dark Wide)</div>
            <TextField
              label="Title"
              value={home.mosaic.card4Title}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card4Title: v } })}
            />
            <TextField
              label="Subtitle"
              value={home.mosaic.card4Subtitle}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card4Subtitle: v } })}
            />
            <ImagePickerField
              label="Backdrop Texture Photo"
              value={home.mosaic.card4ImageUrl}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card4ImageUrl: v } })}
              availableAssets={assets}
              onUploaded={onAssetUploaded}
            />
          </div>

          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
            <div className="text-xs font-bold uppercase text-[#06283d]">Card 2 (White Box)</div>
            <TextField
              label="Title"
              value={home.mosaic.card2Title}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card2Title: v } })}
            />
            <TextField
              label="Subtitle"
              value={home.mosaic.card2Subtitle}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card2Subtitle: v } })}
            />
            <ImagePickerField
              label="Left Photo Tile"
              value={home.mosaic.photo1Url}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, photo1Url: v } })}
              availableAssets={assets}
              onUploaded={onAssetUploaded}
            />
          </div>

          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
            <div className="text-xs font-bold uppercase text-[#06283d]">Card 3 (White Box)</div>
            <TextField
              label="Title"
              value={home.mosaic.card3Title}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card3Title: v } })}
            />
            <TextField
              label="Subtitle"
              value={home.mosaic.card3Subtitle}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card3Subtitle: v } })}
            />
            <ImagePickerField
              label="Right Tall Photo Tile"
              value={home.mosaic.photo2Url}
              onChange={(v) => updateHome({ mosaic: { ...home.mosaic, photo2Url: v } })}
              availableAssets={assets}
              onUploaded={onAssetUploaded}
            />
          </div>

          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3 md:col-span-2">
            <div className="text-xs font-bold uppercase text-[#06283d]">Card 5 (Full-Width Easy To Find Banner)</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField
                label="Title"
                value={home.mosaic.card5Title || "Easy to find"}
                onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card5Title: v } })}
              />
              <TextField
                label="Subtitle"
                value={home.mosaic.card5Subtitle || "Every station on Google Maps and in the EVION app."}
                onChange={(v) => updateHome({ mosaic: { ...home.mosaic, card5Subtitle: v } })}
              />
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title={`Find EVION Near You (${home.findEvion.stations.length} Hubs)`}
        subtitle="Add, edit, or delete district pins and Google Maps coordinates."
        action={
          <button
            type="button"
            onClick={addStation}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add District Hub</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Section Title"
            value={home.findEvion.heading}
            onChange={(v) =>
              updateHome({ findEvion: { ...home.findEvion, heading: v } })
            }
          />
          <TextField
            label="Partner CTA Label"
            value={home.findEvion.partnerButtonLabel}
            onChange={(v) =>
              updateHome({ findEvion: { ...home.findEvion, partnerButtonLabel: v } })
            }
          />
        </div>

        <div className="space-y-3 pt-2 max-h-[540px] overflow-y-auto pr-1">
          {home.findEvion.stations.map((st, idx) => (
            <div key={st.id + idx} className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-black text-base uppercase text-[#06283d]">
                  {idx + 1}. {st.city} — {st.name}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateHome({
                      findEvion: {
                        ...home.findEvion,
                        stations: home.findEvion.stations.filter((_, i) => i !== idx),
                      },
                    })
                  }
                  className="p-1.5 text-neutral-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <TextField
                  label="City / Chevron Label"
                  value={st.city}
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, city: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
                <TextField
                  label="Hub Name"
                  value={st.name}
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, name: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
                <TextField
                  label="Map Search Query"
                  value={st.mapQuery}
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, mapQuery: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
                <TextField
                  label="Address"
                  value={st.address}
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, address: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
                <label className="block space-y-1">
                  <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
                    Station Status
                  </span>
                  <select
                    value={st.status || "UPCOMING"}
                    onChange={(e) => {
                      const next = [...home.findEvion.stations];
                      next[idx] = {
                        ...st,
                        status: e.target.value as "LIVE" | "UPCOMING",
                      };
                      updateHome({ findEvion: { ...home.findEvion, stations: next } });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/15 transition-all"
                  >
                    <option value="UPCOMING">UPCOMING</option>
                    <option value="LIVE">LIVE</option>
                  </select>
                </label>
                <TextField
                  label="Opening Month"
                  value={st.openingMonth || ""}
                  placeholder="e.g. April 2027"
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, openingMonth: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
                <NumberField
                  label="Latitude"
                  value={st.lat}
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, lat: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
                <NumberField
                  label="Longitude"
                  value={st.lng}
                  onChange={(v) => {
                    const next = [...home.findEvion.stations];
                    next[idx] = { ...st, lng: v };
                    updateHome({ findEvion: { ...home.findEvion, stations: next } });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="The Minds Who Keep Us Charged & Banners">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Eyebrow"
            value={home.mindsSection.eyebrow}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, eyebrow: v } })
            }
          />
          <TextField
            label="Title Line 1"
            value={home.mindsSection.titleLine1}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, titleLine1: v } })
            }
          />
          <TextField
            label="Title Line 2"
            value={home.mindsSection.titleLine2}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, titleLine2: v } })
            }
          />
          <TextField
            label="Title Line 3"
            value={home.mindsSection.titleLine3}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, titleLine3: v } })
            }
          />
          <TextField
            label="Button Label"
            value={home.mindsSection.ctaLabel}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, ctaLabel: v } })
            }
          />
        </div>
        <TextareaField
          label="Description"
          value={home.mindsSection.paragraph}
          onChange={(v) =>
            updateHome({ mindsSection: { ...home.mindsSection, paragraph: v } })
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ImagePickerField
            label="Slanted Banner Background"
            value={home.mindsSection.bannerImageUrl}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, bannerImageUrl: v } })
            }
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
          <ImagePickerField
            label="Founder Portrait Image"
            value={home.mindsSection.founderImageUrl}
            onChange={(v) =>
              updateHome({ mindsSection: { ...home.mindsSection, founderImageUrl: v } })
            }
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-neutral-100">
          <div className="space-y-3">
            <TextField
              label="Driver Call Heading"
              value={home.callBanner.heading}
              onChange={(v) => updateHome({ callBanner: { ...home.callBanner, heading: v } })}
            />
            <TextareaField
              label="Driver Call Description"
              rows={2}
              value={home.callBanner.description}
              onChange={(v) =>
                updateHome({ callBanner: { ...home.callBanner, description: v } })
              }
            />
            <TextField
              label="Driver Call Button"
              value={home.callBanner.buttonLabel}
              onChange={(v) =>
                updateHome({ callBanner: { ...home.callBanner, buttonLabel: v } })
              }
            />
          </div>

          <div className="space-y-3">
            <TextField
              label="Become Franchise Eyebrow"
              value={home.becomeFranchise.eyebrow}
              onChange={(v) =>
                updateHome({ becomeFranchise: { ...home.becomeFranchise, eyebrow: v } })
              }
            />
            <TextField
              label="Become Franchise Heading"
              value={home.becomeFranchise.heading}
              onChange={(v) =>
                updateHome({ becomeFranchise: { ...home.becomeFranchise, heading: v } })
              }
            />
            <TextareaField
              label="Become Franchise Description"
              rows={2}
              value={home.becomeFranchise.description}
              onChange={(v) =>
                updateHome({ becomeFranchise: { ...home.becomeFranchise, description: v } })
              }
            />
            <TextField
              label="Become Franchise CTA"
              value={home.becomeFranchise.buttonLabel}
              onChange={(v) =>
                updateHome({ becomeFranchise: { ...home.becomeFranchise, buttonLabel: v } })
              }
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Plug In. Tap. Or Go. (4 Charging Modes incl. UPI)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Section Eyebrow"
            value={home.waysToCharge.eyebrow}
            onChange={(v) =>
              updateHome({ waysToCharge: { ...home.waysToCharge, eyebrow: v } })
            }
          />
          <TextField
            label="Section Heading"
            value={home.waysToCharge.heading}
            onChange={(v) =>
              updateHome({ waysToCharge: { ...home.waysToCharge, heading: v } })
            }
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {home.waysToCharge.modes.map((mode, idx) => (
            <div key={mode.id} className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
              <div className="font-bold text-xs uppercase text-[#0086a8] flex items-center justify-between gap-2">
                <span>
                  Mode {mode.numeral} ({mode.id.toUpperCase()})
                </span>
                <label className="inline-flex items-center gap-1.5 font-sans font-bold text-[11px] text-neutral-700 normal-case cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(mode.comingSoon)}
                    onChange={(e) => {
                      const next = [...home.waysToCharge.modes];
                      next[idx] = { ...mode, comingSoon: e.target.checked };
                      updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                    }}
                    className="rounded border-neutral-300 text-[#00b4d8] focus:ring-[#00b4d8]"
                  />
                  Coming soon
                </label>
              </div>
              <TextField
                label="Tab Label"
                value={mode.tabLabel}
                onChange={(v) => {
                  const next = [...home.waysToCharge.modes];
                  next[idx] = { ...mode, tabLabel: v };
                  updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                }}
              />
              <TextField
                label="Card Title"
                value={mode.title}
                onChange={(v) => {
                  const next = [...home.waysToCharge.modes];
                  next[idx] = { ...mode, title: v };
                  updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                }}
              />
              <TextareaField
                label="Description"
                rows={2}
                value={mode.description}
                onChange={(v) => {
                  const next = [...home.waysToCharge.modes];
                  next[idx] = { ...mode, description: v };
                  updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                }}
              />
              <div className="grid grid-cols-2 gap-2">
                <TextField
                  label="Footer Tag"
                  value={mode.footerTag}
                  onChange={(v) => {
                    const next = [...home.waysToCharge.modes];
                    next[idx] = { ...mode, footerTag: v };
                    updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                  }}
                />
                <TextField
                  label="Footer Highlight"
                  value={mode.footerHighlight}
                  onChange={(v) => {
                    const next = [...home.waysToCharge.modes];
                    next[idx] = { ...mode, footerHighlight: v };
                    updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                  }}
                />
              </div>
              {typeof mode.imageUrl === "string" && (
                <ImagePickerField
                  label="Mode Visual Image"
                  value={mode.imageUrl}
                  onChange={(v) => {
                    const next = [...home.waysToCharge.modes];
                    next[idx] = { ...mode, imageUrl: v };
                    updateHome({ waysToCharge: { ...home.waysToCharge, modes: next } });
                  }}
                  availableAssets={assets}
                  onUploaded={onAssetUploaded}
                />
              )}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function ServicePageEditor({
  content,
  onChange,
  assets,
  onAssetUploaded,
}: EditorProps) {
  const { service } = content;
  const updateService = (patch: Partial<SiteContent["service"]>) =>
    onChange({ ...content, service: { ...service, ...patch } });

  const addFormat = () => {
    const nextFmt: StationFormatConfig = {
      cls: String.fromCharCode(65 + service.stationFormats.length),
      name: "New Format",
      where: "High-traffic EV corridor",
      offers: "Fast charging and driver amenities",
      pennantColor: "#00b4d8",
      pennantText: "#ffffff",
    };
    updateService({ stationFormats: [...service.stationFormats, nextFmt] });
  };

  return (
    <div className="space-y-6">
      <SectionCard title="What We Do — Hero Section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={service.heroEyebrow}
            onChange={(v) => updateService({ heroEyebrow: v })}
          />
          <TextField
            label="Headline Main"
            value={service.heroTitleMain}
            onChange={(v) => updateService({ heroTitleMain: v })}
          />
          <TextField
            label="Headline Highlight"
            value={service.heroTitleHighlight}
            onChange={(v) => updateService({ heroTitleHighlight: v })}
          />
          <TextareaField
            label="Hero Description"
            rows={2}
            value={service.heroDescription}
            onChange={(v) => updateService({ heroDescription: v })}
          />
          <ImagePickerField
            label="Hero Arch Photo"
            value={service.heroBackdropImageUrl}
            onChange={(v) => updateService({ heroBackdropImageUrl: v })}
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
          <ImagePickerField
            label="Hero Charger Cutout"
            value={service.heroChargerImageUrl}
            onChange={(v) => updateService({ heroChargerImageUrl: v })}
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
        </div>
      </SectionCard>

      <SectionCard title="Our Services (6 Pillars)">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Eyebrow"
            value={service.servicesEyebrow}
            onChange={(v) => updateService({ servicesEyebrow: v })}
          />
          <TextField
            label="Heading"
            value={service.servicesHeading}
            onChange={(v) => updateService({ servicesHeading: v })}
          />
          <TextField
            label="Subtitle"
            value={service.servicesSubtitle}
            onChange={(v) => updateService({ servicesSubtitle: v })}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {service.servicesList.map((svc, idx) => (
            <div key={svc.num + idx} className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2.5">
              <div className="font-bold text-xs uppercase text-[#06283d]">Service #{svc.num}</div>
              <TextField
                label="Title"
                value={svc.title}
                onChange={(v) => {
                  const next = [...service.servicesList];
                  next[idx] = { ...svc, title: v };
                  updateService({ servicesList: next });
                }}
              />
              <TextareaField
                label="Description"
                rows={2}
                value={svc.text}
                onChange={(v) => {
                  const next = [...service.servicesList];
                  next[idx] = { ...svc, text: v };
                  updateService({ servicesList: next });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={`Station Formats (${service.stationFormats.length})`}
        action={
          <button
            type="button"
            onClick={addFormat}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Format</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Eyebrow"
            value={service.formatsEyebrow}
            onChange={(v) => updateService({ formatsEyebrow: v })}
          />
          <TextField
            label="Heading"
            value={service.formatsHeading}
            onChange={(v) => updateService({ formatsHeading: v })}
          />
        </div>
        <div className="space-y-3">
          {service.stationFormats.map((fmt, idx) => (
            <div key={fmt.cls + idx} className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-black text-base uppercase text-[#06283d]">
                  {fmt.cls} — {fmt.name}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateService({
                      stationFormats: service.stationFormats.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-neutral-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <TextField
                  label="Format Name"
                  value={fmt.name}
                  onChange={(v) => {
                    const next = [...service.stationFormats];
                    next[idx] = { ...fmt, name: v };
                    updateService({ stationFormats: next });
                  }}
                />
                <TextField
                  label="Where"
                  value={fmt.where}
                  onChange={(v) => {
                    const next = [...service.stationFormats];
                    next[idx] = { ...fmt, where: v };
                    updateService({ stationFormats: next });
                  }}
                />
                <TextField
                  label="What it offers"
                  value={fmt.offers}
                  onChange={(v) => {
                    const next = [...service.stationFormats];
                    next[idx] = { ...fmt, offers: v };
                    updateService({ stationFormats: next });
                  }}
                />
                <ColorField
                  label="Pennant BG"
                  value={fmt.pennantColor}
                  onChange={(v) => {
                    const next = [...service.stationFormats];
                    next[idx] = { ...fmt, pennantColor: v };
                    updateService({ stationFormats: next });
                  }}
                />
                <ColorField
                  label="Pennant Text"
                  value={fmt.pennantText}
                  onChange={(v) => {
                    const next = [...service.stationFormats];
                    next[idx] = { ...fmt, pennantText: v };
                    updateService({ stationFormats: next });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Fast Charging vs Ultra Fast Charging Hardware">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <TextField
              label="Left Badge Tag"
              value={service.hardware.fastSpecTag}
              onChange={(v) =>
                updateService({ hardware: { ...service.hardware, fastSpecTag: v } })
              }
            />
            <TextField
              label="Left Title"
              value={service.hardware.fastTitle}
              onChange={(v) =>
                updateService({ hardware: { ...service.hardware, fastTitle: v } })
              }
            />
            <StringListEditor
              label="Fast Charging Spec List"
              items={service.hardware.fastSpecs}
              onChange={(next) =>
                updateService({ hardware: { ...service.hardware, fastSpecs: next } })
              }
              addLabel="Add Spec"
            />
          </div>

          <div className="space-y-4">
            <TextField
              label="Right Badge Tag"
              value={service.hardware.ultraSpecTag}
              onChange={(v) =>
                updateService({ hardware: { ...service.hardware, ultraSpecTag: v } })
              }
            />
            <TextField
              label="Right Title"
              value={service.hardware.ultraTitle}
              onChange={(v) =>
                updateService({ hardware: { ...service.hardware, ultraTitle: v } })
              }
            />
            <StringListEditor
              label="Ultra Fast Charging Spec List"
              items={service.hardware.ultraSpecs}
              onChange={(next) =>
                updateService({ hardware: { ...service.hardware, ultraSpecs: next } })
              }
              addLabel="Add Spec"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-neutral-100">
          <ImagePickerField
            label="Center Charger Image"
            value={service.hardware.chargerImageUrl}
            onChange={(v) =>
              updateService({ hardware: { ...service.hardware, chargerImageUrl: v } })
            }
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
          <TextField
            label="Center Series Caption"
            value={service.hardware.seriesCaption}
            onChange={(v) =>
              updateService({ hardware: { ...service.hardware, seriesCaption: v } })
            }
          />
        </div>
      </SectionCard>

      <SectionCard title="How Charging Works Steps">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Eyebrow"
            value={service.howItWorks.eyebrow}
            onChange={(v) =>
              updateService({ howItWorks: { ...service.howItWorks, eyebrow: v } })
            }
          />
          <TextField
            label="Heading"
            value={service.howItWorks.heading}
            onChange={(v) =>
              updateService({ howItWorks: { ...service.howItWorks, heading: v } })
            }
          />
          <TextField
            label="Subtitle"
            value={service.howItWorks.subtitle}
            onChange={(v) =>
              updateService({ howItWorks: { ...service.howItWorks, subtitle: v } })
            }
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {service.howItWorks.steps.map((st, idx) => (
            <TextField
              key={st.step + idx}
              label={`Step ${st.step} Copy`}
              value={st.text}
              onChange={(v) => {
                const next = [...service.howItWorks.steps];
                next[idx] = { ...st, text: v };
                updateService({ howItWorks: { ...service.howItWorks, steps: next } });
              }}
            />
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function AboutPageEditor({
  content,
  onChange,
  assets,
  onAssetUploaded,
}: EditorProps) {
  const { about } = content;
  const updateAbout = (patch: Partial<SiteContent["about"]>) =>
    onChange({ ...content, about: { ...about, ...patch } });

  return (
    <div className="space-y-6">
      <SectionCard title="About Hero & Key Metrics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Eyebrow"
            value={about.heroEyebrow}
            onChange={(v) => updateAbout({ heroEyebrow: v })}
          />
          <TextField
            label="Headline Main"
            value={about.heroTitleMain}
            onChange={(v) => updateAbout({ heroTitleMain: v })}
          />
          <TextField
            label="Headline Highlight"
            value={about.heroTitleHighlight}
            onChange={(v) => updateAbout({ heroTitleHighlight: v })}
          />
          <TextField
            label="Stat 1 Value"
            value={about.heroStat1Value}
            onChange={(v) => updateAbout({ heroStat1Value: v })}
          />
          <TextField
            label="Stat 1 Label"
            value={about.heroStat1Label}
            onChange={(v) => updateAbout({ heroStat1Label: v })}
          />
          <TextField
            label="Bookmark Tag"
            value={about.heroBookmarkTag}
            onChange={(v) => updateAbout({ heroBookmarkTag: v })}
          />
          <TextField
            label="Stat 2 Value"
            value={about.heroStat2Value}
            onChange={(v) => updateAbout({ heroStat2Value: v })}
          />
          <TextField
            label="Stat 2 Label"
            value={about.heroStat2Label}
            onChange={(v) => updateAbout({ heroStat2Label: v })}
          />
        </div>
        <TextareaField
          label="Hero Description"
          rows={3}
          value={about.heroDescription}
          onChange={(v) => updateAbout({ heroDescription: v })}
        />
        <ImagePickerField
          label="Hero Cutout Image"
          value={about.heroImageUrl}
          onChange={(v) => updateAbout({ heroImageUrl: v })}
          availableAssets={assets}
          onUploaded={onAssetUploaded}
        />
      </SectionCard>

      <SectionCard title="Our Story & Founder Spotlight">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Founder Name"
            value={about.founder.name}
            onChange={(v) => updateAbout({ founder: { ...about.founder, name: v } })}
          />
          <TextField
            label="Founder Role"
            value={about.founder.role}
            onChange={(v) => updateAbout({ founder: { ...about.founder, role: v } })}
          />
          <TextField
            label="LinkedIn Label"
            value={about.founder.linkedinNote}
            onChange={(v) =>
              updateAbout({ founder: { ...about.founder, linkedinNote: v } })
            }
          />
          <TextField
            label="LinkedIn URL (optional)"
            placeholder="https://linkedin.com/in/..."
            value={about.founder.linkedinHref}
            onChange={(v) =>
              updateAbout({ founder: { ...about.founder, linkedinHref: v } })
            }
          />
          <TextField
            label="Story Heading Main"
            value={about.founder.storyHeadingMain}
            onChange={(v) =>
              updateAbout({ founder: { ...about.founder, storyHeadingMain: v } })
            }
          />
          <TextField
            label="Story Heading Highlight"
            value={about.founder.storyHeadingHighlight}
            onChange={(v) =>
              updateAbout({ founder: { ...about.founder, storyHeadingHighlight: v } })
            }
          />
        </div>
        <TextareaField
          label="Founder Story Bio"
          rows={4}
          value={about.founder.storyParagraph}
          onChange={(v) =>
            updateAbout({ founder: { ...about.founder, storyParagraph: v } })
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Pull Quote"
            value={about.founder.quote}
            onChange={(v) => updateAbout({ founder: { ...about.founder, quote: v } })}
          />
          <TextField
            label="Quote Attribution"
            value={about.founder.quoteCite}
            onChange={(v) =>
              updateAbout({ founder: { ...about.founder, quoteCite: v } })
            }
          />
        </div>
        <ImagePickerField
          label="Founder Portrait Image"
          value={about.founder.imageUrl}
          onChange={(v) => updateAbout({ founder: { ...about.founder, imageUrl: v } })}
          availableAssets={assets}
          onUploaded={onAssetUploaded}
        />
      </SectionCard>

      <SectionCard title="At a Glance Animated Counters">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Eyebrow"
            value={about.atAGlance.eyebrow}
            onChange={(v) => updateAbout({ atAGlance: { ...about.atAGlance, eyebrow: v } })}
          />
          <TextField
            label="Heading"
            value={about.atAGlance.heading}
            onChange={(v) => updateAbout({ atAGlance: { ...about.atAGlance, heading: v } })}
          />
          <TextField
            label="Subtitle"
            value={about.atAGlance.subtitle}
            onChange={(v) => updateAbout({ atAGlance: { ...about.atAGlance, subtitle: v } })}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {about.atAGlance.counters.map((cnt, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
              <TextField
                label="Counter Label"
                value={cnt.label}
                onChange={(v) => {
                  const next = [...about.atAGlance.counters];
                  next[idx] = { ...cnt, label: v };
                  updateAbout({ atAGlance: { ...about.atAGlance, counters: next } });
                }}
              />
              <div className="grid grid-cols-2 gap-2">
                <NumberField
                  label="Target"
                  value={cnt.target}
                  onChange={(v) => {
                    const next = [...about.atAGlance.counters];
                    next[idx] = { ...cnt, target: v };
                    updateAbout({ atAGlance: { ...about.atAGlance, counters: next } });
                  }}
                />
                <TextField
                  label="Suffix"
                  value={cnt.suffix}
                  onChange={(v) => {
                    const next = [...about.atAGlance.counters];
                    next[idx] = { ...cnt, suffix: v };
                    updateAbout({ atAGlance: { ...about.atAGlance, counters: next } });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Mission, Vision, Promises & Ribbons">
        <TextareaField
          label="Our Mission Statement"
          rows={3}
          value={about.missionVision.missionText}
          onChange={(v) =>
            updateAbout({
              missionVision: { ...about.missionVision, missionText: v },
            })
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Our Vision Text"
            value={about.missionVision.visionText}
            onChange={(v) =>
              updateAbout({
                missionVision: { ...about.missionVision, visionText: v },
              })
            }
          />
          <TextField
            label="Brand Line Main"
            value={about.missionVision.brandLineMain}
            onChange={(v) =>
              updateAbout({
                missionVision: { ...about.missionVision, brandLineMain: v },
              })
            }
          />
          <TextField
            label="Brand Line Highlight"
            value={about.missionVision.brandLineHighlight}
            onChange={(v) =>
              updateAbout({
                missionVision: { ...about.missionVision, brandLineHighlight: v },
              })
            }
          />
        </div>

        <div className="space-y-2 pt-2 border-t border-neutral-100">
          <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
            What We Stand For (5 Promises)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {about.standFor.promises.map((pr, idx) => (
              <div key={pr.num} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
                <TextField
                  label={`#${pr.num} Title`}
                  value={pr.title}
                  onChange={(v) => {
                    const next = [...about.standFor.promises];
                    next[idx] = { ...pr, title: v };
                    updateAbout({ standFor: { ...about.standFor, promises: next } });
                  }}
                />
                <TextField
                  label="Promise Line"
                  value={pr.line}
                  onChange={(v) => {
                    const next = [...about.standFor.promises];
                    next[idx] = { ...pr, line: v };
                    updateAbout({ standFor: { ...about.standFor, promises: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-neutral-100">
          <TextField
            label="Ribbon 1"
            value={about.ribbons.line1}
            onChange={(v) => updateAbout({ ribbons: { ...about.ribbons, line1: v } })}
          />
          <TextField
            label="Ribbon 2"
            value={about.ribbons.line2}
            onChange={(v) => updateAbout({ ribbons: { ...about.ribbons, line2: v } })}
          />
          <TextField
            label="Ribbon 3"
            value={about.ribbons.line3}
            onChange={(v) => updateAbout({ ribbons: { ...about.ribbons, line3: v } })}
          />
        </div>
      </SectionCard>
    </div>
  );
}

export function FranchisePageEditor({
  content,
  onChange,
}: Omit<EditorProps, "assets" | "onAssetUploaded">) {
  const { franchise } = content;
  const updateFranchise = (patch: Partial<SiteContent["franchise"]>) =>
    onChange({ ...content, franchise: { ...franchise, ...patch } });

  const addModel = () => {
    const newModel: PartnerModelConfig = {
      id: `MODEL_${Date.now()}`,
      title: "NEW MODEL",
      fullName: "Custom Partnership Model",
      whoInvests: "Investor",
      whoOwns: "Investor",
      whoRuns: "EVION",
      investment: "₹20 L",
      share: "80% of station profit",
      year1Return: "12%",
      payback: "4 years",
      bestFor: "Commercial hubs",
      highlight: false,
      variant: 1,
    };
    updateFranchise({ models: [...franchise.models, newModel] });
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Franchise Hero & Stat Strip">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Hero Eyebrow"
            value={franchise.heroEyebrow}
            onChange={(v) => updateFranchise({ heroEyebrow: v })}
          />
          <TextField
            label="Hero Title Main"
            value={franchise.heroTitleMain}
            onChange={(v) => updateFranchise({ heroTitleMain: v })}
          />
          <TextField
            label="Hero Title Sub"
            value={franchise.heroTitleSub}
            onChange={(v) => updateFranchise({ heroTitleSub: v })}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {franchise.heroStats.map((st, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
              <TextField
                label={`Stat ${idx + 1} Value`}
                value={st.val}
                onChange={(v) => {
                  const next = [...franchise.heroStats];
                  next[idx] = { ...st, val: v };
                  updateFranchise({ heroStats: next });
                }}
              />
              <TextField
                label="Label (optional)"
                value={st.label}
                onChange={(v) => {
                  const next = [...franchise.heroStats];
                  next[idx] = { ...st, label: v };
                  updateFranchise({ heroStats: next });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="SBI EV Mitra Financing Section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Scheme Badge"
            value={franchise.sbiMitra.badge}
            onChange={(v) =>
              updateFranchise({ sbiMitra: { ...franchise.sbiMitra, badge: v } })
            }
          />
          <TextField
            label="CTA Button Label"
            value={franchise.sbiMitra.ctaLabel}
            onChange={(v) =>
              updateFranchise({ sbiMitra: { ...franchise.sbiMitra, ctaLabel: v } })
            }
          />
          <TextField
            label="Headline Part 1"
            value={franchise.sbiMitra.titleMain}
            onChange={(v) =>
              updateFranchise({ sbiMitra: { ...franchise.sbiMitra, titleMain: v } })
            }
          />
          <TextField
            label="Headline Highlight"
            value={franchise.sbiMitra.titleHighlight}
            onChange={(v) =>
              updateFranchise({ sbiMitra: { ...franchise.sbiMitra, titleHighlight: v } })
            }
          />
        </div>
        <TextareaField
          label="Description"
          rows={3}
          value={franchise.sbiMitra.description}
          onChange={(v) =>
            updateFranchise({ sbiMitra: { ...franchise.sbiMitra, description: v } })
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {franchise.sbiMitra.highlights.map((hl, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
              <TextField
                label={`Card ${idx + 1} Value`}
                value={hl.title}
                onChange={(v) => {
                  const next = [...franchise.sbiMitra.highlights];
                  next[idx] = { ...hl, title: v };
                  updateFranchise({ sbiMitra: { ...franchise.sbiMitra, highlights: next } });
                }}
              />
              <TextField
                label="Description"
                value={hl.desc}
                onChange={(v) => {
                  const next = [...franchise.sbiMitra.highlights];
                  next[idx] = { ...hl, desc: v };
                  updateFranchise({ sbiMitra: { ...franchise.sbiMitra, highlights: next } });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={`Partner Models (${franchise.models.length})`}
        action={
          <button
            type="button"
            onClick={addModel}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Model</span>
          </button>
        }
      >
        <div className="space-y-4">
          {franchise.models.map((m, idx) => (
            <div key={m.id + idx} className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-black text-base uppercase text-[#06283d]">
                  {m.title} — {m.fullName}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateFranchise({
                      models: franchise.models.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-neutral-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <TextField
                  label="Title"
                  value={m.title}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, title: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Full Name"
                  value={m.fullName}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, fullName: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Capex Display"
                  value={m.investment}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, investment: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Profit Share"
                  value={m.share}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, share: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Y1 Return*"
                  value={m.year1Return}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, year1Return: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Payback*"
                  value={m.payback}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, payback: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Who Invests"
                  value={m.whoInvests}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, whoInvests: v };
                    updateFranchise({ models: next });
                  }}
                />
                <TextField
                  label="Best For"
                  value={m.bestFor}
                  onChange={(v) => {
                    const next = [...franchise.models];
                    next[idx] = { ...m, bestFor: v };
                    updateFranchise({ models: next });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="ROI Calculator Defaults & Financial Model Constants">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NumberField
            label="FICO Capex Base (₹)"
            value={franchise.roiDefaults.ficoCapexBase}
            onChange={(v) =>
              updateFranchise({ roiDefaults: { ...franchise.roiDefaults, ficoCapexBase: v } })
            }
          />
          <NumberField
            label="FICO w/ Transformer (₹)"
            value={franchise.roiDefaults.ficoCapexTransformer}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, ficoCapexTransformer: v },
              })
            }
          />
          <NumberField
            label="JV Investor Ratio (0.7 = 70%)"
            step="0.01"
            value={franchise.roiDefaults.jvInvestorRatio}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, jvInvestorRatio: v },
              })
            }
          />
          <NumberField
            label="Loan Interest Rate (%)"
            step="0.1"
            value={franchise.roiDefaults.loanInterestRatePct}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, loanInterestRatePct: v },
              })
            }
          />
          <NumberField
            label="Default Vehicles / Day"
            value={franchise.roiDefaults.defaultVehiclesPerDay}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, defaultVehiclesPerDay: v },
              })
            }
          />
          <NumberField
            label="Default kWh / Vehicle"
            value={franchise.roiDefaults.defaultKwhPerVehicle}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, defaultKwhPerVehicle: v },
              })
            }
          />
          <NumberField
            label="Default Tariff (₹/kWh)"
            value={franchise.roiDefaults.defaultTariff}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, defaultTariff: v },
              })
            }
          />
          <NumberField
            label="FICO Profit Share (0.8 = 80%)"
            step="0.01"
            value={franchise.roiDefaults.ficoProfitShare}
            onChange={(v) =>
              updateFranchise({
                roiDefaults: { ...franchise.roiDefaults, ficoProfitShare: v },
              })
            }
          />
        </div>
        <TextareaField
          label="Assured Return Guarantee Text"
          rows={2}
          value={franchise.assuredGuaranteeText}
          onChange={(v) => updateFranchise({ assuredGuaranteeText: v })}
        />
        <TextareaField
          label="ROI Footnote"
          rows={2}
          value={franchise.footnote}
          onChange={(v) => updateFranchise({ footnote: v })}
        />
      </SectionCard>

      <SectionCard title="Roles, Steps & Apply Districts">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StringListEditor
            label="What EVION Does For Partners"
            items={franchise.evionDoes}
            onChange={(next) => updateFranchise({ evionDoes: next })}
            addLabel="Add Responsibility"
          />
          <StringListEditor
            label="Apply Form Districts"
            items={franchise.applyDistricts}
            onChange={(next) => updateFranchise({ applyDistricts: next })}
            addLabel="Add District"
          />
        </div>
      </SectionCard>
    </div>
  );
}
