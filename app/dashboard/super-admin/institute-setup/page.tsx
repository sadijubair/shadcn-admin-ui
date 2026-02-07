"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import Image from "next/image"

export default function InstituteSetupPage() {
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleEdit = () => {
    setIsEditMode(true)
  }

  const handleCancel = () => {
    setIsEditMode(false)
    // Reset form or reload data here
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    // Save logic here
    setIsEditMode(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Institute Setup</h1>
        <p className="text-muted-foreground">
          Configure your institute information and settings
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>
            Enter the basic details of your educational institution
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            {/* Institute Logo */}
            <div className="space-y-2">
              <Label htmlFor="logo">
                Institute Logo
              </Label>
              <div className="flex items-center gap-4">
                <Input
                  id="logo"
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="max-w-md"
                  disabled={!isEditMode}
                />
                {logoPreview && (
                  <div className="border rounded-lg p-2">
                    <Image
                      src={logoPreview}
                      alt="Logo Preview"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* First Row: Institute Name, Short Name, Institute Address */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="instituteName">
                  Institute Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="instituteName"
                  placeholder="Purba Bakalia City Corporation High School"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shortName">Short Name</Label>
                <Input
                  id="shortName"
                  placeholder="PBCCHS"
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instituteAddress">
                  Institute Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="instituteAddress"
                  placeholder="Abdul Latif Hat, 18 No.Ward, East Bakalia, P.S-Bakali"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>
            </div>

            {/* Second Row: Institute Email, Institute Phone, প্রতিষ্ঠানের নাম বাংলায় */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="instituteEmail">
                  Institute Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="instituteEmail"
                  type="email"
                  placeholder="pbcc4010@gmail.com"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="institutePhone">
                  Institute Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="institutePhone"
                  type="tel"
                  placeholder="01309131385"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instituteNameBangla">
                  Institute Name (বাংলায়) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="instituteNameBangla"
                  placeholder="পূর্ব বাকলিয়া সিটি কর্পোরেশন উচ্চ বিদ্যালয়"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>
            </div>

            {/* Third Row: EIIN, ESTD, Institute Code */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="eiin">
                  EIIN <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="eiin"
                  placeholder="EIIN"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estd">
                  ESTD <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="estd"
                  placeholder="ESTD"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instituteCode">
                  Institute Code <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="instituteCode"
                  placeholder="Institute Code"
                  required
                  disabled={!isEditMode}
                  className={!isEditMode ? "opacity-100" : ""}
                />
              </div>
            </div>

            {/* Board */}
            <div className="space-y-2">
              <Label htmlFor="board">
                Board <span className="text-destructive">*</span>
              </Label>
              <Select required disabled={!isEditMode}>
                <SelectTrigger id="board" className={`max-w-md ${!isEditMode ? "opacity-100" : ""}`}>
                  <SelectValue placeholder="Select Board" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bise">Board of Intermediate and Secondary Education</SelectItem>
                  <SelectItem value="dhaka">Dhaka Education Board</SelectItem>
                  <SelectItem value="chittagong">Chittagong Education Board</SelectItem>
                  <SelectItem value="rajshahi">Rajshahi Education Board</SelectItem>
                  <SelectItem value="comilla">Comilla Education Board</SelectItem>
                  <SelectItem value="jessore">Jessore Education Board</SelectItem>
                  <SelectItem value="barisal">Barisal Education Board</SelectItem>
                  <SelectItem value="sylhet">Sylhet Education Board</SelectItem>
                  <SelectItem value="dinajpur">Dinajpur Education Board</SelectItem>
                  <SelectItem value="madrasah">Bangladesh Madrasah Education Board</SelectItem>
                  <SelectItem value="technical">Bangladesh Technical Education Board</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              {!isEditMode ? (
                <Button type="button" onClick={handleEdit}>Edit</Button>
              ) : (
                <>
                  <Button type="submit">Save Changes</Button>
                  <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
                </>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
