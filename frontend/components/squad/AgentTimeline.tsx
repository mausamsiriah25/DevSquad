'use client';

import React from 'react';
import { Clock } from 'lucide-react';
import { AgentTelemetryEvent } from '@/types/workspace';
import { Badge } from '@/components/ui/Badge';

export interface AgentTimelineProps {
  events: AgentTelemetryEvent[];
}

export function AgentTimeline({ events }: AgentTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="p-4 text-center text-slate-500 italic text-xs font-mono-code select-none">
        No agent activity yet. Dispatch a task to view the coordination timeline.
      </div>
    );
  }

  return (
    <div className="space-y-2 p-2 font-mono-code text-xs">
      {events.map((event, index) => (
        <div
          key={event.id}
          className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-500">#{index + 1}</span>
              <span className="font-semibold text-cyan-300 uppercase text-[11px]">
                {event.role}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {event.durationMs !== undefined && (
                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {event.durationMs}ms
                </span>
              )}
              <Badge variant="slate" size="sm">
                {event.state}
              </Badge>
            </div>
          </div>

          <p className="text-slate-300 text-[11px] leading-relaxed">{event.summary}</p>
        </div>
      ))}
    </div>
  );
}
