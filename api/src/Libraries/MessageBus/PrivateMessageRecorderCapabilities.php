<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus;

trait PrivateMessageRecorderCapabilities
{
    /** @var object[] */
    private array $recordedEvents = [];

    /**
     * @return object[]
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

    protected function recordEvent(object $message): void
    {
        $this->recordedEvents[] = $message;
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
