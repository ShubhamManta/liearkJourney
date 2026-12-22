"use client";

import { useEffect, useMemo } from "react";
import Header from "@/components/Header";
import HeroFeature from "@/components/HeroFeature";
import CategoryFilterBar from "@/components/CategoryFilterBar";
import BlogGrid from "@/components/BlogGrid";
import PartnerHotelsStrip from "@/components/PartnerHotelsStrip";
import BlogReaderModal from "@/components/BlogReaderModal";
import Footer from "@/components/Footer";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  clearSelectedPlace,
  fetchBlogs,
  selectActiveFilter,
  selectAllPlaces,
  selectBlogsError,
  selectBlogsLoading,
  selectBlogsStatus,
  selectPlace,
  selectSearchQuery,
  selectSelectedPlace,
  setActiveFilter,
  setSearchQuery,
} from "@/redux/features/myFunction";

export default function Home() {
  const dispatch = useAppDispatch();

  const places = useAppSelector(selectAllPlaces);
  const status = useAppSelector(selectBlogsStatus);
  const loading = useAppSelector(selectBlogsLoading);
  const error = useAppSelector(selectBlogsError);
  const selectedPlace = useAppSelector(selectSelectedPlace);
  const activeFilter = useAppSelector(selectActiveFilter);
  const searchQuery = useAppSelector(selectSearchQuery);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBlogs());
    }
  }, [dispatch, status]);

  // Unique destination & property type filters derived from Redux state
  const destinations = useMemo(() => {
    const citySet = new Set(places.map((p) => p.place));
    const typeSet = new Set(places.map((p) => p.propertyType));
    return ["All", ...Array.from(citySet), ...Array.from(typeSet)];
  }, [places]);

  // Filter logic across place, propertyType, name, blog title/excerpt/tags
  const filteredPlaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return places.filter((item) => {
      const matchesFilter =
        activeFilter === "All" ||
        item.place === activeFilter ||
        item.propertyType === activeFilter;

      if (!matchesFilter) return false;
      if (!query) return true;

      const haystack = [
        item.name,
        item.place,
        item.category,
        item.location.city,
        item.location.district,
        item.location.state,
        item.blog.title,
        item.blog.excerpt,
        ...item.blog.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [places, activeFilter, searchQuery]);

  const isFiltering = activeFilter !== "All" || searchQuery.trim().length > 0;
  const featuredPlace = places[0] ?? null;
  // Avoid repeating the featured hero story inside the default unfiltered 2x2 grid
  const gridPlaces = isFiltering
    ? filteredPlaces
    : filteredPlaces.filter((item) => item.id !== featuredPlace?.id);

  const handleRefresh = () => {
    dispatch(fetchBlogs());
  };

  const handleResetFilters = () => {
    dispatch(setActiveFilter("All"));
    dispatch(setSearchQuery(""));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#171614]">
      <Header
        onRefresh={handleRefresh}
        isRefreshing={loading || status === "pending"}
      />

      <main className="flex-1">
        <HeroFeature
          place={featuredPlace}
          loading={loading || status === "idle" || status === "pending"}
          onReadStory={(place) => dispatch(selectPlace(place))}
        />

        <CategoryFilterBar
          destinations={destinations}
          activeFilter={activeFilter}
          searchQuery={searchQuery}
          totalResults={filteredPlaces.length}
          status={status}
          onFilterChange={(filter) => dispatch(setActiveFilter(filter))}
          onSearchChange={(query) => dispatch(setSearchQuery(query))}
        />

        <BlogGrid
          places={gridPlaces}
          status={status === "idle" ? "pending" : status}
          error={error}
          onReadStory={(place) => dispatch(selectPlace(place))}
          onRetry={handleRefresh}
          onResetFilters={handleResetFilters}
        />

        <PartnerHotelsStrip
          places={places}
          onSelectPlace={(place) => dispatch(selectPlace(place))}
        />
      </main>

      <Footer />

      <BlogReaderModal
        place={selectedPlace}
        onClose={() => dispatch(clearSelectedPlace())}
      />
    </div>
  );
}
