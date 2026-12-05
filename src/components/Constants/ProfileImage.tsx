import { useRef } from "react";
import { SERVER_SIDR_API } from "@/config";
import { useMyDocuments, useUploadDocuments } from "@/hooks/useUploadDocuments";
import { FiCamera, FiLoader } from "react-icons/fi";

const ProfileImage = ({
  variant = "square",
  editable = false,
}: {
  variant?: "square" | "circle";
  editable?: boolean;
}) => {
  const { data: documents } = useMyDocuments();
  const upload = useUploadDocuments();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const profilePhoto = documents?.find(
    (doc: any) => doc.type === "PROFILE_PHOTO",
  );
  const profilePhotoUrl = profilePhoto?.file
    ? `${SERVER_SIDR_API}/${profilePhoto.file}`
    : "/profile.avif";

  const shapeClasses =
    variant === "circle"
      ? "h-24 w-24 rounded-full ring-4 ring-white shadow-md"
      : "h-20 w-20 rounded-sm shadow-lg";

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const formData = new FormData();
    formData.append("PROFILE_PHOTO", file);
    upload.mutate(formData);
  };

  return (
    <div className={`relative shrink-0 ${editable ? "group" : ""}`}>
      <div
        className={`${shapeClasses} bg-slate-900 flex items-center justify-center text-white overflow-hidden`}
      >
        <img
          src={profilePhotoUrl}
          alt="Avatar"
          className="h-full w-full object-cover"
        />
        {editable && upload.isPending && (
          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
            <FiLoader className="animate-spin text-white" size={20} />
          </div>
        )}
      </div>

      {editable && (
        <>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Change photo"
            className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center border-2 border-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-blue-600"
          >
            <FiCamera size={14} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
        </>
      )}
    </div>
  );
};

export default ProfileImage;
