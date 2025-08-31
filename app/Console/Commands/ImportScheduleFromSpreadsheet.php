<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Str;
use Statamic\Facades\Entry;

class ImportScheduleFromSpreadsheet extends Command
{
    protected $signature = 'import:schedule';

    public function handle(): void
    {
        $file = fopen('fixtures.csv', 'r');

        $sharks = Entry::query()->where('collection', 'teams')->where('title', 'B. Braun Sheffield Hatters')->first();

        while ($line = fgetcsv($file)) {
            [$date, $competition, $homeAway, $team, $ticketLink] = $line;

            $opponent = Entry::query()->where('collection', 'teams')->where('title', $team)->first();

            $fixtureDate = Date::parse("$date");

            $comp = Entry::query()
                ->where('collection', 'competitions')
                ->where('title', '=', ($competition === 'CH') ? 'Super League Basketball Championship' : 'Super League Basketball Trophy')
                ->first();

            $entry = Entry::make()
                ->collection('fixtures')
                ->date($fixtureDate)
                ->data([
                    'title' => $fixtureDate->format('d-m-y').' '.$team,
                    'competition' => $comp->id,
                    'home_away' => Str::lower($homeAway),
                    'home_team' => ($homeAway === 'Home' ? $sharks : $opponent)->id,
                    'away_team' => ($homeAway === 'Away' ? $sharks : $opponent)->id,
                    'ticket_link' => $ticketLink,
                    'season' => '2022/23',
                ]);

            $entry->save();
        }

        fclose($file);
    }
}
