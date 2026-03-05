import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ImageIcon, Leaf, Loader2, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import {
  CROP_TYPES,
  getRandomConfidence,
  getRandomDisease,
} from "../data/diseaseData";

export interface AnalysisResult {
  diseaseName: string;
  confidenceScore: number;
  cropType: string;
  imagePreview: string;
}

interface UploadSectionProps {
  onResult: (result: AnalysisResult) => void;
}

export default function UploadSection({ onResult }: UploadSectionProps) {
  const [dragOver, setDragOver] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [cropType, setCropType] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !imagePreview) return;
    setIsAnalyzing(true);
    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2200));
    const disease = getRandomDisease();
    const confidence = getRandomConfidence();
    setIsAnalyzing(false);
    onResult({
      diseaseName: disease,
      confidenceScore: confidence,
      cropType: cropType || "Other",
      imagePreview,
    });
  };

  const handleReset = () => {
    setImagePreview(null);
    setSelectedFile(null);
    setCropType("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <section
      id="upload"
      className="py-20 px-4"
      style={{ background: "var(--cream-warm)" }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "var(--green-pale)",
              color: "var(--green-forest)",
            }}
          >
            <Leaf className="w-4 h-4" />
            AI-Powered Detection
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{
              color: "var(--green-deep)",
              fontFamily: "Bricolage Grotesque, system-ui, sans-serif",
            }}
          >
            Check Your Plant
          </h2>
          <p className="text-lg" style={{ color: "var(--brown-earth)" }}>
            Take a clear photo of a leaf and our AI will identify any diseases
            in seconds
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card
            className="p-6 sm:p-8 shadow-xl border-0"
            style={{ background: "white", borderRadius: "1.5rem" }}
          >
            {/* Upload zone */}
            <div className="mb-6">
              <Label
                className="text-base font-semibold mb-3 block"
                style={{ color: "var(--green-deep)" }}
              >
                📷 Your Leaf Photo
              </Label>

              <AnimatePresence mode="wait">
                {!imagePreview ? (
                  <motion.div
                    key="dropzone"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    data-ocid="upload.dropzone"
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className="relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 overflow-hidden"
                    style={{
                      borderColor: dragOver
                        ? "var(--green-medium)"
                        : "var(--green-light)",
                      background: dragOver
                        ? "oklch(0.88 0.06 145 / 0.15)"
                        : "oklch(0.93 0.04 140 / 0.5)",
                      minHeight: "200px",
                    }}
                  >
                    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                      <motion.div
                        animate={{ y: dragOver ? -4 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center justify-center w-16 h-16 rounded-full mb-4"
                        style={{ background: "var(--green-pale)" }}
                      >
                        {dragOver ? (
                          <ImageIcon
                            className="w-8 h-8"
                            style={{ color: "var(--green-medium)" }}
                          />
                        ) : (
                          <Upload
                            className="w-8 h-8"
                            style={{ color: "var(--green-medium)" }}
                          />
                        )}
                      </motion.div>
                      <p
                        className="text-lg font-semibold mb-1"
                        style={{ color: "var(--green-forest)" }}
                      >
                        {dragOver
                          ? "Drop your photo here!"
                          : "Drag your leaf photo here, or tap to upload"}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: "var(--brown-light)" }}
                      >
                        Supports JPG, PNG, WEBP (max 10MB)
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleInputChange}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative rounded-2xl overflow-hidden"
                    style={{ border: "2px solid var(--green-light)" }}
                  >
                    <img
                      src={imagePreview}
                      alt="Leaf preview"
                      className="w-full object-cover"
                      style={{ maxHeight: "280px", objectFit: "cover" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <button
                      type="button"
                      onClick={handleReset}
                      className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-sm font-semibold text-white backdrop-blur-sm transition-colors"
                      style={{ background: "rgba(0,0,0,0.45)" }}
                    >
                      Change Photo
                    </button>
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-sm font-medium">
                      <ImageIcon className="w-4 h-4" />
                      Photo ready
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Crop type selector */}
            <div className="mb-6">
              <Label
                className="text-base font-semibold mb-3 block"
                style={{ color: "var(--green-deep)" }}
              >
                🌱 What Crop is This?{" "}
                <span
                  className="text-sm font-normal"
                  style={{ color: "var(--brown-light)" }}
                >
                  (optional)
                </span>
              </Label>
              <Select value={cropType} onValueChange={setCropType}>
                <SelectTrigger
                  data-ocid="upload.select"
                  className="h-12 text-base rounded-xl"
                  style={{ borderColor: "var(--green-light)" }}
                >
                  <SelectValue placeholder="Select your crop type..." />
                </SelectTrigger>
                <SelectContent>
                  {CROP_TYPES.map((crop) => (
                    <SelectItem
                      key={crop}
                      value={crop}
                      className="text-base py-2"
                    >
                      {crop}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Analyze button */}
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div
                  key="loading"
                  data-ocid="upload.loading_state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-6 rounded-2xl"
                  style={{ background: "var(--green-pale)" }}
                >
                  <Loader2
                    className="w-10 h-10 animate-spin mb-3"
                    style={{ color: "var(--green-medium)" }}
                  />
                  <p
                    className="text-lg font-semibold"
                    style={{ color: "var(--green-forest)" }}
                  >
                    AI is analyzing your leaf...
                  </p>
                  <p
                    className="text-sm mt-1"
                    style={{ color: "var(--brown-light)" }}
                  >
                    This usually takes 2–3 seconds
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="button"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Button
                    data-ocid="upload.submit_button"
                    onClick={handleAnalyze}
                    disabled={!imagePreview}
                    className="w-full h-14 text-xl font-bold rounded-2xl shadow-lg transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed border-0"
                    style={{
                      background: imagePreview
                        ? "var(--green-forest)"
                        : "oklch(0.75 0.05 145)",
                      color: "white",
                    }}
                  >
                    <Leaf className="w-5 h-5 mr-2" />
                    {imagePreview ? "Analyze Now" : "Upload a Photo First"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {!imagePreview && (
              <p
                className="text-center text-sm mt-3"
                style={{ color: "var(--brown-light)" }}
              >
                💡 <strong>Tip:</strong> For best results, take a close-up photo
                of a single leaf in good light
              </p>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
