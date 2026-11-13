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

// gs.eventQueue is a global Glide API too.
CrossScopePrivilege({
    $id: Now.ID['execute_glide_event_management'],
    targetType: 'scriptable',
    targetName: 'Glide API: event management',
    targetScope: 'global',
    operation: 'execute',
    status: 'allowed',
})

// Scripted REST handlers: the request object and the response methods we call.
CrossScopePrivilege({
    $id: Now.ID['execute_rest_api_request'],
    targetType: 'scriptable',
    targetName: 'RESTAPIRequest',
    targetScope: 'global',
    operation: 'execute',
    status: 'allowed',
})

CrossScopePrivilege({
    $id: Now.ID['execute_rest_response_set_body'],
    targetType: 'scriptable',
    targetName: 'ScriptableServiceResultBuilder.setBody',
    targetScope: 'global',
    operation: 'execute',
    status: 'allowed',
})

CrossScopePrivilege({
    $id: Now.ID['execute_rest_response_set_status'],
    targetType: 'scriptable',
    targetName: 'ScriptableServiceResultBuilder.setStatus',
    targetScope: 'global',
    operation: 'execute',
    status: 'allowed',
})

// UI action scripts call current.update(); enforcing mode needs GlideRecord.update declared.
CrossScopePrivilege({
    $id: Now.ID['execute_glide_record_update'],
    targetType: 'scriptable',
    targetName: 'GlideRecord.update',
    targetScope: 'global',
    operation: 'execute',
    status: 'allowed',
})
