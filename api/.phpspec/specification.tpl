<?php

namespace %namespace%;

%imports%

class %name% extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(%subject_class%::class);
    }
}
