<?php

namespace App\Livewire;

use Illuminate\View\View;
use Livewire\Component;
use Statamic\Facades\Entry;

class Schedule extends Component
{
    public string $season = '2025-26' ;

    public string $type = 'upcoming';

    public string $location = '';

    public string $competition = '';

    public $team;

    protected $queryString = ['season', 'competition', 'location', 'type'];

    public function mount($team): void
    {
        $this->team = $team;
    }

    public function render(): View
    {
        $query = Entry::query()
            ->where('status', 'published')
            ->where('collection', 'fixtures')
            ->where('season', $this->season)
            ->where(function ($query) {
                $query->where('home_team', $this->team['id'])
                    ->orWhere('away_team', $this->team['id']);
            })
            ->orderBy('date');

        if ($this->type === 'upcoming') {
            $query->whereDate('date', '>=', now());
        }

        if ($this->type === 'past') {
            $query->whereDate('date', '<', now());
        }

        if ($this->competition) {
            $competition = Entry::query()
                ->where('collection', 'competitions')
                ->where('title', '=', $this->competition)
                ->first();

            $query->where('competition', $competition->id);
        }

        if ($this->location) {
            $query->where('home_away', $this->location);
        }

        return view('livewire.schedule', [
            'fixtures' => $query->get()
        ]);
    }
}
