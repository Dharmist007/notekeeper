import moment from "moment";
import { useState } from "react";

const useFilters = (
  initialFilters: Record<string, unknown>,
  onApplyFilter: (filters: Record<string, unknown>) => void,
  onClearFilter: () => void
) => {
  const [filters, setFilters] =
    useState<Record<string, unknown>>(initialFilters);

  const _isFilterApplied = (filters: Record<string, unknown>): boolean => {
    // Iterate over each filter property
    for (const key in filters) {
      if (typeof filters[key]! === "object") {
        // Recursively check properties if the filter is an object (e.g., dateRange)
        if (_isFilterApplied(filters[key]! as Record<string, unknown>)) {
          return true;
        }
      } else if (
        filters[key] !== null && // Check if the value is not null
        filters[key] !== undefined && // Check if the value is not undefined
        filters[key] !== "" && // Check if the value is not an empty string
        (!Array.isArray(filters[key]) || filters[key].length > 0) // Check if the value is not an empty array
      ) {
        return true; // A non-empty filter is applied
      }
    }
    return false; // No filters are applied
  };

  const _onDatesChange = (startDate = null, endDate = null) => {
    // Create a new filters object to avoid mutating the original
    const newFilters = { ...filters };
    newFilters["dateRange"] = {
      // Set the start and end dates
      start: startDate,
      end: endDate,
    };
    // Update the state with the new filters
    setFilters(newFilters);

    // Apply the new filters if both start and end dates are set
    if (startDate && endDate) _applyFilters(newFilters);
  };

  const _handleChangeFilter = (key: string, value: unknown) => {
    // Create a copy of the current filters to avoid mutating the original
    const newFilters = { ...filters };
    // Update the filter value for the given key
    newFilters[key] = value;
    // Update the state with the new filters
    setFilters(newFilters);

    // If no filters are applied, trigger the clear filters callback
    if (!_isFilterApplied(newFilters)) {
      onClearFilter();
      return;
    }

    // Apply the filters if the key is not 'search' or if the value is not empty
    if (key !== "search" || !value?.toString().trim().length) {
      _applyFilters(newFilters);
    }
  };

  const _applyFilters = (filters: Record<string, unknown>) => {
    // Deep clone the filters to avoid mutation
    const payload = JSON.parse(JSON.stringify(filters));

    // Check if there is a dateRange in the filters
    const hasDateRange = Object.keys(payload).includes("dateRange");

    // Remove keys from payload that have empty values
    Object.keys(payload).forEach((key) => {
      if (payload[key] === "") delete payload[key];
    });

    // Format the date range if present
    if (hasDateRange) {
      payload["dateRange"] =
        payload.dateRange.start && payload.dateRange.end
          ? {
              start: moment(payload["dateRange"].start).toISOString(),
              end: moment(payload["dateRange"].end).toISOString(),
            }
          : undefined;
    }

    // Trigger the callback with the processed payload
    onApplyFilter(payload);
  };

  const _handleClearFilters = () => {
    setFilters(initialFilters);
    // Trigger the callback to notify the parent component
    onClearFilter();
  };

  return {
    filters,
    isFilterApplied: _isFilterApplied,
    setFilters,
    onDatesChange: _onDatesChange,
    onChangeFilter: _handleChangeFilter,
    onRemoveFilters: _handleClearFilters,
    applyFilters: _applyFilters,
  };
};

export default useFilters;
