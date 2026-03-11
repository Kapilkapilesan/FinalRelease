
import React from 'react';
import { colors } from '@/themes/colors';
import { SearchableSelect } from '@/components/common/SearchableSelect';

interface BranchOption {
    id: number;
    branch_name: string;
}

interface CenterOption {
    id: number;
    center_name: string;
}

interface CollectionFiltersProps {
    branches: BranchOption[];
    centers: CenterOption[];
    selectedBranch: string;
    selectedCenter: string;
    onBranchChange: (branchId: string) => void;
    onCenterChange: (centerId: string) => void;
    selectedDate: string;
    onDateChange: (date: string) => void;
}

export function CollectionFilters({
    branches,
    centers,
    selectedBranch,
    selectedCenter,
    onBranchChange,
    onCenterChange,
    selectedDate,
    onDateChange
}: CollectionFiltersProps) {

    const branchOptions = branches.map((branch) => ({
        id: branch.id.toString(),
        label: branch.branch_name
    }));

    const centerOptions = centers.map((center) => ({
        id: center.id.toString(),
        label: center.center_name
    }));

    return (
        <div className="bg-card rounded-2xl p-5 border border-border-default shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <SearchableSelect
                        label="Select Branch *"
                        options={branchOptions}
                        value={selectedBranch}
                        onChange={(val) => onBranchChange(val ? val.toString() : "")}
                        placeholder="Choose a branch"
                        searchPlaceholder="FILTER BRANCH..."
                    />
                </div>
                <div>
                    <SearchableSelect
                        label="Select Center"
                        options={centerOptions}
                        value={selectedCenter}
                        onChange={(val) => onCenterChange(val ? val.toString() : "")}
                        placeholder={!selectedBranch ? "All Centers" : (centers.length === 0 ? "No centers open today" : "All Centers")}
                        searchPlaceholder="FILTER CENTER..."
                        disabled={!selectedBranch || centers.length === 0}
                    />
                </div>
                <div>
                    <div className="flex items-center justify-between mb-2 px-1">
                        <label className="block text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Collection Date</label>
                        {selectedDate && (
                            <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.1em]">
                                📅 {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })}
                            </span>
                        )}
                    </div>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => onDateChange(e.target.value)}
                        className="w-full px-5 py-4 bg-muted-bg/30 border-2 rounded-2xl transition-all border-border-divider/50 hover:border-border-default/80 focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/10 text-sm font-black text-text-primary uppercase tracking-tight outline-none"
                    />
                </div>
            </div>
        </div>
    );
}
