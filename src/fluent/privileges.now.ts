import { CrossScopePrivilege } from '@servicenow/sdk/core'

// ride_lead references sys_user, which lives in global.
CrossScopePrivilege({
    $id: Now.ID['read_sys_user'],
    targetType: 'sys_db_object',
    targetName: 'sys_user',
    targetScope: 'global',
    operation: 'read',
    status: 'allowed',
})
