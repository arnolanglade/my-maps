<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use PhpSpec\ObjectBehavior;

class CategoryCodeSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(CategoryCode::class);
    }
}
