const Avatar = ({ name }: { name: string }) => {
  return (
    <div className="h-8 w-8 rounded-full bg-linear-to-r from-cyan-600 to-blue-600 text-white flex items-center justify-center text-xs font-bold">
      {name?.charAt(0)}
    </div>
  );
};

export default Avatar;