import React, { useState, useEffect } from "react";
import { PackageCard } from "../Library/PackageCard";

export const LibraryPackageView = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/library-packages") // ideally /api/packages
      .then((res) => res.json())
      .then((data) => {
        setPackages(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  if (loading) {
    return (
      <p className="text-center mt-20 text-slate-500">
        Loading packages...
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      <h1 className="text-4xl font-serif font-bold mb-10">
        Select Packages
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-12
      justify-items-center">
        {packages.map((pkg) => (
          <PackageCard
            key={pkg.packageId}
            pkg={pkg}
          />
        ))}
      </div>
    </div>
  );
};
