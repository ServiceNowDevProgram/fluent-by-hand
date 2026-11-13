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

// gs.getProperty is a global Glide API; enforcing mode needs it declared.
CrossScopePrivilege({
    $id: Now.ID['execute_glide_properties'],
    targetType: 'scriptable',
    targetName: 'Glide API: properties',
    targetScope: 'global',
    operation: 'execute',
    status: 'allowed',
})
