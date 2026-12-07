<?php

namespace App\Enums;

enum StatusTypes: string
{
    case Pending = 'pending';


    case Accepted = 'accepted';
    case Rejected = 'rejected';
    case Scheduled = 'scheduled';


    case Completed = 'completed';
    case Conflicted = 'conflicted';


    case Open = 'open';
    case Closed = 'closed';
}
