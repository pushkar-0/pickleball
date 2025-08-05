"use client"

import { useState } from "react"

const colorOptions = [
  // Row 1
  ["#4a7c59", "#2d5016", "#1a3d1a", "#8b7355", "#654321", "#8b4513"],
  // Row 2
  ["#d2b48c", "#8b4513", "#483d8b", "#708090", "#4682b4", "#1e90ff"],
  // Row 3
  ["#a9a9a9", "#87ceeb", "#ffd700", "#ff6347", "#dc143c", "#000000"],
]

export default function Component() {
  const [selectedCourtColor, setSelectedCourtColor] = useState("#ff6347")
  const [selectedBorderColor, setSelectedBorderColor] = useState("#ffd700")
  const [selectedNonVolleyColor, setSelectedNonVolleyColor] = useState("#4682b4")

  const ColorSection = ({
    title,
    colors,
    selectedColor,
    onColorSelect,
  }: {
    title: string
    colors: string[][]
    selectedColor: string
    onColorSelect: (color: string) => void
  }) => (
    <div className="flex flex-col items-center space-y-3">
      <h3 className="font-bold text-sm text-red-600 text-center">{title}</h3>
      <div className="grid grid-cols-6 gap-1">
        {colors.flat().map((color, colorIndex) => (
          <button
            key={colorIndex}
            className={`w-8 h-8 border-2 ${selectedColor === color ? "border-black" : "border-gray-300"}`}
            style={{ backgroundColor: color }}
            onClick={() => onColorSelect(color)}
          />
        ))}
      </div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      {/* Header Section with Logo and Title */}
      <div className="flex items-start gap-8 mb-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img src="/centr-logo.webp" alt="THE CENTR" className="h-24 w-auto" />
        </div>

        {/* Header Content */}
        <div className="flex-1">
          <h1 className="text-red-600 font-bold text-xl mb-3">PICKLEBALL COURT COLOR COMBINATIONS | COURT DESIGNER</h1>
          <h2 className="font-semibold text-base mb-2">Create your own pickleball court color combinations</h2>
          <p className="text-sm text-gray-700">
            Use our Pickleball Court Designer to create your own pickleball court color combinations. Choose from our 18
            standard court colors.
          </p>
        </div>
      </div>

      {/* Court Visualization */}
      <div className="mb-12 flex justify-center">
        <div className="relative">
          <div className="p-12 rounded-lg" style={{ backgroundColor: selectedBorderColor }}>
            {/* Court Layout */}
            <div className="relative w-96 h-60 border-4 border-white">
              {/* Left side courts */}
              <div
                className="absolute left-0 top-0 w-32 h-28 border-2 border-white"
                style={{ backgroundColor: selectedCourtColor }}
              />
              <div
                className="absolute left-0 bottom-0 w-32 h-32 border-2 border-white"
                style={{ backgroundColor: selectedCourtColor }}
              />

              {/* Center Non-Volley Zone sections */}
              <div
                className="absolute left-32 top-0 w-32 h-full border-2 border-white"
                style={{ backgroundColor: selectedNonVolleyColor }}
              />

              {/* Right side courts */}
              <div
                className="absolute right-0 top-0 w-32 h-28 border-2 border-white"
                style={{ backgroundColor: selectedCourtColor }}
              />
              <div
                className="absolute right-0 bottom-0 w-32 h-32 border-2 border-white"
                style={{ backgroundColor: selectedCourtColor }}
              />

              {/* Center line */}
              <div className="absolute left-1/2 top-0 w-0.5 h-full bg-white transform -translate-x-0.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Color Selection Sections */}
      <div className="grid grid-cols-3 gap-16 mb-6">
        <ColorSection
          title="COURT"
          colors={colorOptions}
          selectedColor={selectedCourtColor}
          onColorSelect={setSelectedCourtColor}
        />

        <ColorSection
          title="BORDER"
          colors={colorOptions}
          selectedColor={selectedBorderColor}
          onColorSelect={setSelectedBorderColor}
        />

        <ColorSection
          title="NON-VOLLEY ZONE"
          colors={colorOptions}
          selectedColor={selectedNonVolleyColor}
          onColorSelect={setSelectedNonVolleyColor}
        />
      </div>

      {/* Fine Print - Aligned with the start of the color sections */}
      <div className="flex justify-center mt-6">
        <div className="w-full max-w-4xl">
          <div className="text-xs text-gray-700 space-y-2">
            <p>*Note: Brown is a ColorPlus fusion blend (50/50 field mix of Maroon & Light Green).</p>
            <p>
              ** Colors may vary slightly from actual product. Different light sources and time of day can affect
              perception of colors.
            </p>
            <p>*** Brite Red, Tournament Purple, and Orange are higher cost pigments.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
