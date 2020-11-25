<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Command;

trait EventRecorderCapabilities
{
    /** @var Event[] */
    private array $recordedEvents = [];

    private function recordEvent(Event $message): void
    {
        $this->recordedEvents[] = $message;
    }

    /**
     * @return Event[]
     */
    public function recordedMessages(): array
    {
        $messages = $this->recordedEvents;
        $this->recordedEvents = [];

        return $messages;
    }

    public function eraseRecordedEvents(): void
    {
        $this->recordedEvents = [];
    }

    public function hasRecordedEvent(string $eventClassname): bool
    {
        foreach ($this->recordedEvents as $event) {
            if ($event instanceof $eventClassname) {
                return true;
            }
        }

        return false;
    }

    public function areRecordedEventsEmpties(): bool
    {
        return 0 === \count($this->recordedEvents);
    }
}
