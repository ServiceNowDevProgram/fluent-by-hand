import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    assign_closure: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'a7e5e1e65b904ae2b1b411a256adfa1e'
                        deleted: false
                    }
                    block_negative_height: {
                        table: 'sys_script'
                        id: 'ae038f7e448b4a148d8f64f3d7f8dbfb'
                    }
                    block_open_after_failed_inspection: {
                        table: 'sys_script'
                        id: '6da4a3785c424604b11090bee8d7a802'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '0e88cc71cc0d464aaf3a9dd800e079a9'
                    }
                    capacity_is_saved: {
                        table: 'sys_atf_step'
                        id: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                    }
                    close_ride: {
                        table: 'sys_hub_action_instance_v2'
                        id: '0560b367f4344999b1df845d4a89509d'
                    }
                    closure_teacups_storm: {
                        table: 'x_679488_rideops_closure'
                        id: '6dc2869a25af4f26bcc7b06ca757bad1'
                    }
                    create_closure: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'd03094049bab44128db5e8d1c506c2d9'
                    }
                    'date-fns@4.4.0/index.js': {
                        table: 'sys_module'
                        id: '428c2286d8b94c0c8227bd5186b60bc9'
                    }
                    'date-fns@4.4.0/package.json': {
                        table: 'sys_module'
                        id: 'bd2dc33c0c6f42989ff44457cee55f82'
                    }
                    email_ride_lead: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'c716067f90f94f269e24460498a3ac1d'
                    }
                    emergency_stop: {
                        table: 'sys_ui_action'
                        id: '72d27a255910408c84e537de4a527959'
                    }
                    execute_glide_event_management: {
                        table: 'sys_scope_privilege'
                        id: '9d3fe43347b38350e52659db416d43d5'
                    }
                    execute_glide_properties: {
                        table: 'sys_scope_privilege'
                        id: '9c5d603b47738350e52659db416d4380'
                    }
                    execute_glide_record_update: {
                        table: 'sys_scope_privilege'
                        id: 'd382f4ff93b743508543b2597bba100a'
                    }
                    execute_rest_api_request: {
                        table: 'sys_scope_privilege'
                        id: 'fd503c3747b38350e52659db416d432e'
                    }
                    execute_rest_response_set_body: {
                        table: 'sys_scope_privilege'
                        id: '16503c3747b38350e52659db416d4348'
                    }
                    execute_rest_response_set_status: {
                        table: 'sys_scope_privilege'
                        id: 'e6c774084ce646fda3b38dc7d16118f1'
                    }
                    failed_ride_stays_closed: {
                        table: 'sys_atf_test'
                        id: 'da812a3832e64b56b65989950905d8a9'
                    }
                    get_downtime_variables: {
                        table: 'sys_hub_action_instance_v2'
                        id: '7e830d67a647406591cedd28b3d77de2'
                    }
                    has_ride_lead: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'a4684290fb7d447d95cdd5b02a791471'
                    }
                    insert_capacity_ride: {
                        table: 'sys_atf_step'
                        id: '4304cf1bca25483cafdb4afafaf0a509'
                    }
                    insert_failed_inspection: {
                        table: 'sys_atf_step'
                        id: '2141ba00ee7d48238a64ab22702031d0'
                    }
                    insert_failed_ride: {
                        table: 'sys_atf_step'
                        id: '1627b0a1b432495c884d2eceae15107e'
                    }
                    insert_inspection: {
                        table: 'sys_atf_step'
                        id: 'e0b3df6b305a46ffb90ccb4ab4048cbf'
                    }
                    insert_ride: {
                        table: 'sys_atf_step'
                        id: '491a56e0badb42b6910aca0235e46079'
                    }
                    inspection_assigned: {
                        table: 'sysevent_email_action'
                        id: 'b39441e6e46d430d8e76c43d2b001cc3'
                    }
                    inspection_failed_event: {
                        table: 'sysevent_register'
                        id: '92b29a73aefa4e0da7f6d012491258b4'
                    }
                    inspection_failed_flow: {
                        table: 'sys_hub_flow'
                        id: '6f0f1a786e5549e99f0b7d87a2319a0d'
                    }
                    inspection_failed_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'c5c4d5b71646470e885ef402a1a4f706'
                    }
                    inspection_max_age: {
                        table: 'sys_properties'
                        id: '115efb58130e4dd4ba0ab92d3f6108d3'
                    }
                    inspection_read: {
                        table: 'sys_security_acl'
                        id: '01797be18cbe429fba089f56f2b267ba'
                    }
                    inspection_result_write: {
                        table: 'sys_security_acl'
                        id: 'eaffe9991e044bdb852c03631c9449c8'
                    }
                    inspection_title: {
                        table: 'sys_script'
                        id: '2dfa50e2d4e24cb5b911bb45902963c1'
                    }
                    inspection_utils: {
                        table: 'sys_script_include'
                        id: '65fd7f633a2b4b6b8f4c3c331d8eb8e6'
                    }
                    inspection_within_2h: {
                        table: 'contract_sla'
                        id: '1c98ac35a14342259cddf4391db491fc'
                    }
                    inspection_write: {
                        table: 'sys_security_acl'
                        id: '960d2fe0e214499b8cb067d549d46ba8'
                    }
                    log_downtime_request: {
                        table: 'sys_hub_action_instance_v2'
                        id: '8ff76582b73c4477a1add1762d3dcfb2'
                    }
                    log_failed_inspection: {
                        table: 'sys_hub_action_instance_v2'
                        id: '1d8dd7f614c54765a370cc8b5d315133'
                    }
                    log_no_lead: {
                        table: 'sys_hub_action_instance_v2'
                        id: '460b7ffa406a4ad19557e404fa45ac94'
                    }
                    major_failure: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'c3e3941e9a0546a8b4f0d00d056fbe35'
                    }
                    min_height_warning: {
                        table: 'sys_script_client'
                        id: 'c0fc0ac37daa43d3a02e4d6d2639cade'
                    }
                    minor_failure: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'e4a06691843e48abbe88adb097122bb4'
                    }
                    module_closures: {
                        table: 'sys_app_module'
                        id: '31aa6a1d7f564d078743b6eb71cbe6d1'
                    }
                    module_inspections: {
                        table: 'sys_app_module'
                        id: '89e4dffec545465c9d98f2f3000ff624'
                    }
                    module_open_rides: {
                        table: 'sys_app_module'
                        id: '420a9774ac3f4ff79197911bb5409a63'
                    }
                    module_rides: {
                        table: 'sys_app_module'
                        id: 'fe539ff7d5354636a6adee1891ebe821'
                    }
                    near_me_c: {
                        table: 'sp_container'
                        id: '022fb6d8f7d643098e33e8e18e507043'
                    }
                    near_me_col: {
                        table: 'sp_column'
                        id: '69a5bc809acf4955962944ea8c610fb3'
                    }
                    near_me_i: {
                        table: 'sp_instance'
                        id: '3ea9051c89b64485848cebb02b1354fa'
                    }
                    near_me_r: {
                        table: 'sp_row'
                        id: 'ddffe2a8899347bba63b9d46712433e3'
                    }
                    no_ride_lead: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'f82ddfc88ea5463baf74f83e96dd5151'
                    }
                    on_inspection_failed: {
                        table: 'sysevent_script_action'
                        id: 'defe9ebd638a422292a55df15ba65f54'
                    }
                    on_ride_closed: {
                        table: 'sysevent_script_action'
                        id: 'ad4a1a69c52b49cdb2cb84e4def56ba1'
                    }
                    open_ride: {
                        table: 'sys_atf_step'
                        id: '9dbfd11ed53c4590915f5ed52b5ef615'
                    }
                    open_rides_widget: {
                        table: 'sp_widget'
                        id: 'e4729cf3ae1b4940ac621fe1f7f47efc'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'fd0c9b0ec91246aaaf38c143a2070e15'
                    }
                    park_close_hour: {
                        table: 'sys_properties'
                        id: '68d8e978974b4cdd9043173e86be6575'
                    }
                    park_open_hour: {
                        table: 'sys_properties'
                        id: 'ca9d98c887d449239be91d72da382b64'
                    }
                    queue_inspection_failed: {
                        table: 'sys_script'
                        id: 'ab89bd55d9ba478793d4e7355c02b6f4'
                    }
                    queue_ride_closed: {
                        table: 'sys_script'
                        id: '6508a0794adc49d5b7160872446121bb'
                    }
                    read_sys_user: {
                        table: 'sys_scope_privilege'
                        id: '02b8c2efe3fb4b08be480614b6b7753c'
                    }
                    reopen_ride: {
                        table: 'sys_ui_action'
                        id: '563f043086c242f88c8256905704b997'
                    }
                    reopen_within_4h: {
                        table: 'contract_sla'
                        id: 'f82f985a38824297be929853b1b7f8cc'
                    }
                    report_ride_issue_item: {
                        table: 'sc_cat_item'
                        id: 'd59ea81d9c5d4d249cc714be8eb2d4a2'
                    }
                    ride_api: {
                        table: 'sys_ws_definition'
                        id: '45b58724e4674485b99d1b42397ccdbe'
                    }
                    ride_api_get: {
                        table: 'sys_ws_operation'
                        id: '608eb9a5592d4d02909afcf84e0e0db2'
                    }
                    ride_api_v1: {
                        table: 'sys_ws_version'
                        id: '5add1f26159f4319a3a5f91dd7c207a3'
                    }
                    ride_api_wait_times: {
                        table: 'sys_ws_operation'
                        id: '55bfe4b050894fa2b66ed2a7eb2fc449'
                    }
                    ride_closed_event: {
                        table: 'sysevent_register'
                        id: 'de105538e8f64b9fb72fd796e275759f'
                    }
                    ride_closed_flow: {
                        table: 'sys_hub_flow'
                        id: 'ca57459065a24323b5ac713585891e23'
                    }
                    ride_closed_lead: {
                        table: 'sysevent_email_action'
                        id: '282d4942681047f795f81e6825cef14c'
                    }
                    ride_closed_reminder: {
                        table: 'sys_script_client'
                        id: '848154270b4145c59783c2085667f20c'
                    }
                    ride_closed_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '9739dc46039f4f438579a780c5f0f6f0'
                    }
                    ride_downtime_flow: {
                        table: 'sys_hub_flow'
                        id: '39310357c5284abda377c72fe6709f04'
                    }
                    ride_downtime_item: {
                        table: 'sc_cat_item'
                        id: 'b1211c5315bd415eb382676b9b9f3863'
                    }
                    ride_downtime_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '4946daa120314847b9605719ec0fee22'
                    }
                    ride_drop_tower: {
                        table: 'x_679488_rideops_ride'
                        id: '819e5325a03a4b0e919ba8d68cb6e2cb'
                    }
                    ride_is_open: {
                        table: 'sys_atf_step'
                        id: '2320e0f32eb849d7adccae877f759c8a'
                    }
                    ride_keeps_hourly_capacity: {
                        table: 'sys_atf_test'
                        id: '9830caf5c5b4428d9647716f8e0ad93e'
                    }
                    ride_kiddie_coaster: {
                        table: 'x_679488_rideops_ride'
                        id: 'b4cede930a054218931f937ee451e196'
                    }
                    ride_log_flume: {
                        table: 'x_679488_rideops_ride'
                        id: 'b2b645049427427495894d883afd96d0'
                    }
                    ride_mine_train: {
                        table: 'x_679488_rideops_ride'
                        id: '1584adfde27241f58393cbe61d81b58c'
                    }
                    ride_opens_after_pass: {
                        table: 'sys_atf_test'
                        id: 'd339642130bb4f26b4b4e1678bc2f0d6'
                    }
                    ride_ops_category: {
                        table: 'sc_category'
                        id: 'b16f67d645484cafbe13432a88385871'
                    }
                    ride_ops_menu: {
                        table: 'sys_app_application'
                        id: '65e39e631fa34968a70b155c2331d22b'
                    }
                    ride_ops_user_criteria: {
                        table: 'user_criteria'
                        id: 'fc9bd38a43ee49999273adfcf796a8ac'
                    }
                    ride_read: {
                        table: 'sys_security_acl'
                        id: 'e1b803776f674972913cdd21cc45745e'
                    }
                    ride_status_utils: {
                        table: 'sys_script_include'
                        id: '2bbaf95cf5394809bc815639c197f58c'
                    }
                    ride_status_write: {
                        table: 'sys_security_acl'
                        id: 'fb2bbee44a4a45759fe96035ddd31285'
                    }
                    ride_teacups: {
                        table: 'x_679488_rideops_ride'
                        id: 'ee64efc609c94099b2201ee488f9c586'
                    }
                    ride_write: {
                        table: 'sys_security_acl'
                        id: 'dd4bd3e17e4743d9ac026e8fc22fd6ef'
                    }
                    rides_c: {
                        table: 'sp_container'
                        id: '2e15f8a0b94842c28effb9f8889e69b2'
                    }
                    rides_col: {
                        table: 'sp_column'
                        id: 'ab4c7d80bc1840f1b5faedbb168180f7'
                    }
                    rides_i: {
                        table: 'sp_instance'
                        id: '34e577b3f023484d976228cb22de21d4'
                    }
                    rides_near_me_widget: {
                        table: 'sp_widget'
                        id: 'e32e1ec345f4447c906d9e9cee1f5a04'
                    }
                    rides_r: {
                        table: 'sp_row'
                        id: 'd4e90177315f4c4f988660e0c466f3e4'
                    }
                    'src_server_inspection-events_ts': {
                        table: 'sys_module'
                        id: 'e7635f99f667465780dd91138967ee20'
                    }
                    src_server_inspections_js: {
                        table: 'sys_module'
                        id: 'b8fe550aefc64c289596125777c65c5a'
                        deleted: true
                    }
                    src_server_inspections_ts: {
                        table: 'sys_module'
                        id: '13cd45c5bcf444dab64a7561d68810e0'
                    }
                    src_server_locations_ts: {
                        table: 'sys_module'
                        id: '50f363b0abdd4e56a2366cbed1f7ee57'
                    }
                    'src_server_ride-api_ts': {
                        table: 'sys_module'
                        id: '5e243f0fdb7141318b405730eaa6e61c'
                    }
                    'src_server_ride-events_ts': {
                        table: 'sys_module'
                        id: '54e12589a4ac4719855e2ee91232d7d3'
                    }
                    'src_server_ride-status_ts': {
                        table: 'sys_module'
                        id: 'fcb258a021ca4eb4a0e9dda049622832'
                    }
                    'src_server_ride-status-utils_js': {
                        table: 'sys_module'
                        id: 'b6408e5afc334595a5947a5b494c27c1'
                        deleted: true
                    }
                    'src_server_ride-status-utils_ts': {
                        table: 'sys_module'
                        id: '2d1017a11f6646fe96d822cd2c46d344'
                    }
                    try_open_failed_ride: {
                        table: 'sys_atf_step'
                        id: '1850b15f384a4fe79b00af06a309cf68'
                    }
                    wait_time_alert_minutes: {
                        table: 'sys_properties'
                        id: 'b444e581926148fa86507265a5ce6ef8'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_form_section'
                        id: '02e41593fcf1405ca096da404c6c0f44'
                        key: {
                            sys_ui_form: {
                                id: '2f7655ae659647f5a4962bdee2373d19'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '03935cf4dafb48a1a83c0865dfb42e02'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '059a45293c7942d8b1f2601241170ece'
                        key: {
                            document_key: '2320e0f32eb849d7adccae877f759c8a'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '083b959954b44277a1361a36df517a6e'
                        key: {
                            document_key: '1850b15f384a4fe79b00af06a309cf68'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0841f91ddc964af8903663481d297e45'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
                            value: 'mechanical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '09d652812afe43e6a24a545695053c92'
                        key: {
                            sys_security_acl: '960d2fe0e214499b8cb067d549d46ba8'
                            sys_user_role: {
                                id: '10985e8637d94e80a45ccce04a996b64'
                                key: {
                                    name: 'x_679488_rideops.ride_inspector'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0a84cf184c544898bfd81b32c3157710'
                        key: {
                            document_key: '9dbfd11ed53c4590915f5ed52b5ef615'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0bcfdba296fd40d095c04b0bb6d25b2c'
                        key: {
                            document_key: '2320e0f32eb849d7adccae877f759c8a'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0cd8939897e742cab8d3f78528332104'
                        key: {
                            document_key: '9dbfd11ed53c4590915f5ed52b5ef615'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ef60a665a8241d4a7746630227e23b1'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0f8d9910740b479dbece4ad4f7e158d6'
                        key: {
                            document_key: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0fd99d5b48844503a0540eff57b81640'
                        key: {
                            document_key: '4304cf1bca25483cafdb4afafaf0a509'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '104952b0363b479c9b972941e3b0d7ed'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'ride'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '10985e8637d94e80a45ccce04a996b64'
                        key: {
                            name: 'x_679488_rideops.ride_inspector'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '129ea84813334857b4ed860903c62e70'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '138ed115f0034c21961cb33a182002b3'
                        key: {
                            sys_security_acl: 'dd4bd3e17e4743d9ac026e8fc22fd6ef'
                            sys_user_role: {
                                id: '10985e8637d94e80a45ccce04a996b64'
                                key: {
                                    name: 'x_679488_rideops.ride_inspector'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '13fc60453ee54a4eaf5a3e63ea92512a'
                        key: {
                            document_key: '2141ba00ee7d48238a64ab22702031d0'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '149c1fd69511453c907f56bfa6b83e80'
                        key: {
                            document_key: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '182ce707d1c94953a6b23d67d7b4f1a4'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'capacity'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19d63bdcb5d747f0b24cec8c07a76106'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'opened_on'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1a9c0d590ee5459fb09c97048a666408'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ride_lead'
                            position: '7'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '1b337655df51465f89418d24c67f6ec2'
                        key: {
                            sc_cat_item: 'b1211c5315bd415eb382676b9b9f3863'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '1bafefd03dea46939e75ddc755824736'
                        key: {
                            category: 'x_679488_rideops_closure'
                            prefix: 'CLS'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '20af874359fd4555b666f345c28731ec'
                        key: {
                            document_key: '9dbfd11ed53c4590915f5ed52b5ef615'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2194162ddf6b43f59677a29471a0e8e7'
                        key: {
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '231c4c94ee0b481ab8affd8497013c29'
                        key: {
                            sys_security_acl: 'eaffe9991e044bdb852c03631c9449c8'
                            sys_user_role: {
                                id: '10985e8637d94e80a45ccce04a996b64'
                                key: {
                                    name: 'x_679488_rideops.ride_inspector'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '23e4999ba32f434cb9fe381c0078e2fb'
                        key: {
                            document_key: '1627b0a1b432495c884d2eceae15107e'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '263aafaf5a31479091654b18004bda8b'
                        key: {
                            table: 'x_679488_rideops_ride'
                            short_description: 'Lock wait time when closed'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '276170929257465189a3c53b30ce0b3b'
                        key: {
                            sys_security_acl: '01797be18cbe429fba089f56f2b267ba'
                            sys_user_role: {
                                id: '529b881e4bac4e92873182dd4865063f'
                                key: {
                                    name: 'x_679488_rideops.guest_services'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '2ae581121b324bcb9b95fd155259eb87'
                        key: {
                            endpoint: 'x_679488_rideops_shift_briefing.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b4c158c69d243ba87de837ad5226e7e'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2b8b5c65364e464ea12ddef261f0a5b3'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            caption: 'Ride Inspection'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2cb4a9155bb342789eaf8fe3d269fc6d'
                        key: {
                            document_key: '2320e0f32eb849d7adccae877f759c8a'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '2da5fdc0324f4a7485ba0036a2d180a5'
                        key: {
                            name: 'x_679488_rideops_ride'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e6d73c2ff194f369f83d6b3f614aaaf'
                        key: {
                            document_key: '2141ba00ee7d48238a64ab22702031d0'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '2f7655ae659647f5a4962bdee2373d19'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '30d0fba5d4854107ba82853c5613325f'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'severity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3187c603b4564d5aa841ca54b3e57d27'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
                            value: 'weather'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '31bc0cefd8d24b10ad77df406ad3868b'
                        key: {
                            list_id: {
                                id: '356f41fc7ac24da1839a6ae32e7dbf49'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'min_height'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '32f65a8cfb0f4b90871dae12f9cb3f34'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '337587ef00bc4758931e7e4c38c557e4'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3468a4c9398649f1b3cb880e33859d39'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'result'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '356f41fc7ac24da1839a6ae32e7dbf49'
                        key: {
                            name: 'x_679488_rideops_ride'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3789b2213eaa41a48d79952e798bb849'
                        key: {
                            sys_security_acl: '01797be18cbe429fba089f56f2b267ba'
                            sys_user_role: {
                                id: '10985e8637d94e80a45ccce04a996b64'
                                key: {
                                    name: 'x_679488_rideops.ride_inspector'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '37ab0aa1157942abb0fed1d91a4aa64e'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3861fd1bcdbe4e1e8db9e3341b0f05e7'
                        key: {
                            document_key: '2320e0f32eb849d7adccae877f759c8a'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '3a67e95d9cb3449484f045d7dc7cb6da'
                        key: {
                            sc_cat_item: 'd59ea81d9c5d4d249cc714be8eb2d4a2'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a8014eebf1d41c29ec7a5833720925c'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
                            value: 'inspection'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3bb814ad768740f08228670aa745ec36'
                        key: {
                            document_key: '9dbfd11ed53c4590915f5ed52b5ef615'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '3e7d27b338574acf94729c13bcc59929'
                        key: {
                            name: 'x_679488_rideops/main'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4051237a306b4b1fb7a1dc784ce1d426'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            value: 'extreme'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '413a590ff96a4fe6a98abc99691677bc'
                        key: {
                            cat_item: 'd59ea81d9c5d4d249cc714be8eb2d4a2'
                            variable_set: 'NULL'
                            name: 'ride'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '414ae148c4bf4d889d70c4f4a6d5243f'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41ae5a87ba534cb8921782c59817c2e2'
                        key: {
                            document_key: 'e0b3df6b305a46ffb90ccb4ab4048cbf'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '437fab29dcbc404a873c570ffee89882'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'park_zone'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '48c87a28482448b19fc8232765a1facf'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4c3310c35a1a4bcca2d95aaabcc29eea'
                        key: {
                            document_key: '491a56e0badb42b6910aca0235e46079'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: '4ca708030a7e43b3aaa704ee5ca2977b'
                        key: {
                            sc_cat_item: 'd59ea81d9c5d4d249cc714be8eb2d4a2'
                            sc_category: 'b16f67d645484cafbe13432a88385871'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '4dc0cecf26c747a99683fc7eec891cee'
                        key: {
                            application_file: '3e7d27b338574acf94729c13bcc59929'
                            source_artifact: 'a7d6a9dfc8724b6fbf5b78d28ccee8ae'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4e560619cc3346ac94a026925c188bde'
                        key: {
                            document_key: '2141ba00ee7d48238a64ab22702031d0'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4fe8a1afaf8d4b9f974114f2bf82b34f'
                        key: {
                            document_key: '1627b0a1b432495c884d2eceae15107e'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '50df7de3e99147deb9f5a39186dc3442'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '515abcafc03e475d818c4077e4b59042'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'severity'
                            value: 'minor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51c2bffd52b84fe28a31f9e9c3bf6050'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'min_height'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '529b881e4bac4e92873182dd4865063f'
                        key: {
                            name: 'x_679488_rideops.guest_services'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '55a8e41439e044beb50e6ae8699a7e03'
                        key: {
                            document_key: 'e0b3df6b305a46ffb90ccb4ab4048cbf'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '573a38f0ecf0421cbf64c9ef1d822d5d'
                        key: {
                            document_key: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '57420d2c068d4d7181692fb7dcceb726'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '589ad8b208cf467c880b405967bb3c37'
                        key: {
                            document_key: '1850b15f384a4fe79b00af06a309cf68'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '58fc6332cc8e4fa18074f41221364b4f'
                        key: {
                            document_key: '4304cf1bca25483cafdb4afafaf0a509'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '5b058cc42346499998196d1ac74eaa99'
                        key: {
                            application_file: 'b1e1a5e99e1f4eabad110e8e7deb133e'
                            source_artifact: 'a7d6a9dfc8724b6fbf5b78d28ccee8ae'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '5b60b89a16794aeba2de49511498d42c'
                        key: {
                            sys_ui_form: {
                                id: 'eff51694b4ca4578911db6ee5f5b4aec'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5be9dacd610a4c0fab9a0831d82d6263'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'result'
                            value: 'pass'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e54b06d0d2d4f5b937f89d88958848f'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'failure_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ed956f055844a3baf5ea198cd71fea7'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'opened_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5eeef31169dd414fa929c8f7db1bd1e1'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6360ef2d0b47400ca84f96c7c99310bb'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '683681b91a6542308b0c78b7ed07d2a3'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'min_height'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b74701da928409a936fe08a1bbf7b6f'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ca3d2c357e848bb9843b72cb5bec8f5'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'ride'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6f0d973f6bf742a5b0b5c356d9572f91'
                        key: {
                            list_id: {
                                id: '356f41fc7ac24da1839a6ae32e7dbf49'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6fc0311752c04bbfa13a222f8ec52ff7'
                        key: {
                            id: 'e0b3df6b305a46ffb90ccb4ab4048cbf'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71248a871b734031a8366264344eaf8e'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'failure_reason'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72bd14c542b84d30aa75820423c4914a'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'severity'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '730642fb68044cca92d9cc84501f2352'
                        key: {
                            name: 'x_679488_rideops.ride_ops_manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73197672a7f24493a8913cee6e400ef5'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'manufacturer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '755de7005bdc4fa1b4fe9a5440c5e70b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '75e6ea65bf384963a14062a4e7523d15'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            value: 'family'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '76161c9d1e6e4320aedd375f69631937'
                        key: {
                            document_key: '1850b15f384a4fe79b00af06a309cf68'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7b14ab1d434c4247abab36d3bc37cfda'
                        key: {
                            id: '2141ba00ee7d48238a64ab22702031d0'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c799b51586845ed8da5f469ecc127ab'
                        key: {
                            document_key: '491a56e0badb42b6910aca0235e46079'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d8dcf3cef13484e98f132a8d31b35f6'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            value: 'kiddieland'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e3e842a4b2c4f6eae79be3d9afdbd46'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80486dbe108441758dfe60df5dd85f15'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'hourly_capacity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '815fd5a36295428bb14278729e7cd5c1'
                        key: {
                            ui_policy: {
                                id: 'cd4895f2fbbd4b96947b568d739197fb'
                                key: {
                                    table: 'x_679488_rideops_ride_inspection'
                                    short_description: 'Require failure reason on failed inspection'
                                }
                            }
                            field: 'failure_reason'
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: '81fa03be0bf4444c9aed3dbbaf24876e'
                        key: {
                            sc_cat_item: 'b1211c5315bd415eb382676b9b9f3863'
                            user_criteria: 'fc9bd38a43ee49999273adfcf796a8ac'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '85ab7e5e86014887b6b2157829dc5ad9'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            value: 'moderate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '862921188ce045699508596acb0fcdcf'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'maintenance_group'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8a952af692754b269089091c3601a49d'
                        key: {
                            name: 'x_679488_rideops_closure'
                            caption: 'Closure'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '8a97d71898914fd2b43a4ecef0dae0b6'
                        key: {
                            id: 'x_679488_rideops_rides'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8aa51dfea0734d689e1613adfe54ad63'
                        key: {
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8daec17b29ca44558bf9fd02ef6df517'
                        key: {
                            ui_policy: {
                                id: '263aafaf5a31479091654b18004bda8b'
                                key: {
                                    table: 'x_679488_rideops_ride'
                                    short_description: 'Lock wait time when closed'
                                }
                            }
                            field: 'wait_time'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '90e5fd40f0424e14b6572562adc7fca2'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '90ef79ababdb4312896e22446a7c9840'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'maintenance_group'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '92c685140d8a4fd1943e168ad4588723'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '94b9f2d3d07d4f279fdbae8de92c2928'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'ride_lead'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '951dd152f3d7402aa8e76870c24ce21a'
                        key: {
                            name: 'x_679488_rideops_closure'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '959fb4c0980a4cbf87233628bea6da4a'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            value: 'lagoon'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '980837d5616b419a82289a36d99754f1'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98098e351e30460fa7c8ddf84cbc1ac3'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'result'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '9b354025d5b24694b4b89a306529561c'
                        key: {
                            cat_item: 'b1211c5315bd415eb382676b9b9f3863'
                            variable_set: 'NULL'
                            name: 'reason'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9bc04285a05145e488994dac41432b11'
                        key: {
                            document_key: '1850b15f384a4fe79b00af06a309cf68'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9c2e60ae204c40aca709f536c98a557f'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'capacity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e5aefd18fef4d6b8238f518f49dd355'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a108e05761404fe689ba4409e54495b1'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'hourly_capacity'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a2cf46f41f684fc9963731c32d317ddf'
                        key: {
                            document_key: '9dbfd11ed53c4590915f5ed52b5ef615'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a579f1107d3b4f02a04727ba9ff1b5b8'
                        key: {
                            name: 'x_679488_rideops_closure'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'a5d2949bcffc4a5a95496c7cec9c07e8'
                        key: {
                            sys_ui_action: '563f043086c242f88c8256905704b997'
                            sys_user_role: {
                                id: '730642fb68044cca92d9cc84501f2352'
                                key: {
                                    name: 'x_679488_rideops.ride_ops_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a636392ec39140d39ab85211542af34b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a744f4d495814504a69f1dc98ff7a01c'
                        key: {
                            list_id: {
                                id: '356f41fc7ac24da1839a6ae32e7dbf49'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'a7d6a9dfc8724b6fbf5b78d28ccee8ae'
                        key: {
                            name: 'x_679488_rideops_ride_board.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aa821207a5184e24b9a20a22a39460c2'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aabf7b9571b5471d8a8b9fdd98424117'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'min_height'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ab31dd0307904c4f8245ed8d6eb49d3f'
                        key: {
                            id: '9dbfd11ed53c4590915f5ed52b5ef615'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ad2fc489edda4da8b8fe65f3918944de'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'wait_time'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ad5fd5a2f40e4183a437e45f3af11106'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'failure_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'b1e1a5e99e1f4eabad110e8e7deb133e'
                        key: {
                            endpoint: 'x_679488_rideops_ride_board.do'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b26290e52f0944cf88ada3fe0ba45e70'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ride'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b2f4b43a47c24b368de32cf24f6c8e79'
                        key: {
                            document_key: '4304cf1bca25483cafdb4afafaf0a509'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b374db9ac433480d817b08ab2bc7c941'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b38de1509b784cf28d6b1a79568cf47a'
                        key: {
                            id: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'b5152641111d43fe8fe3dfe09eae8b56'
                        key: {
                            cat_item: 'b1211c5315bd415eb382676b9b9f3863'
                            variable_set: 'NULL'
                            name: 'ride'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b5efae9b09b64a1fa0ede0dbd23f5a94'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b67d5667871b49768733072a412b0807'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'manufacturer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b6b622baf58341f682c7d5f2f7ba6154'
                        key: {
                            sys_ui_form: {
                                id: '2da5fdc0324f4a7485ba0036a2d180a5'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6c524296e024ae9b2388eafc14d27a9'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'severity'
                            value: 'major'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b72746ae3df6470687cf9fa1e8fd5e73'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b84121e8cf994430a8b67275c260108d'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'hourly_capacity'
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: 'b8bf936b888b459796d12eff70949078'
                        key: {
                            sc_cat_item: 'd59ea81d9c5d4d249cc714be8eb2d4a2'
                            user_criteria: 'fc9bd38a43ee49999273adfcf796a8ac'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b93c803e34af42f2aea97d58a39efe15'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'baf66f003c514d1c93b2f2eee1aaa69c'
                        key: {
                            name: 'x_679488_rideops_ride'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bb3c646297184605b42c37ec6bb79253'
                        key: {
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ride'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bbf0194a36d64bd1a37f961f90a4f1c8'
                        key: {
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc2f1ee14dfc4002ae878149b02c8c5c'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcc65ad9239a498482f24405e5098aa4'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'wait_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: 'beb17aa2d62f4353bb9625e4d6640da9'
                        key: {
                            sc_cat_item: 'b1211c5315bd415eb382676b9b9f3863'
                            sc_category: 'b16f67d645484cafbe13432a88385871'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'c036801c2a544342a873cd1dd219d5f7'
                        key: {
                            endpoint: 'x_679488_rideops_park_status.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c11c5b03299243afa5b5805ee9c175db'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'opened_on'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: 'c2a699d98ede412f89bf8f8bddc60f30'
                        key: {
                            id: 'x_679488_rideops_rides_near_me'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c4ea4dc7e93a425caa0ea9961063192f'
                        key: {
                            sys_security_acl: 'e1b803776f674972913cdd21cc45745e'
                            sys_user_role: {
                                id: '529b881e4bac4e92873182dd4865063f'
                                key: {
                                    name: 'x_679488_rideops.guest_services'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c53040dac5d24e6d915132c31a366b8a'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'ride'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c632ff4cb3434a3d901ffe592ed2953a'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'ride'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c6409bb0411449988bdec5643796a540'
                        key: {
                            document_key: '491a56e0badb42b6910aca0235e46079'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8c628b9de164b7dabc326014c5fde89'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ccc5d8de0b7c4ccca597f9ad8201f56e'
                        key: {
                            document_key: '1627b0a1b432495c884d2eceae15107e'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'cd4895f2fbbd4b96947b568d739197fb'
                        key: {
                            table: 'x_679488_rideops_ride_inspection'
                            short_description: 'Require failure reason on failed inspection'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ce2591486994404191cfc7254c53d3a5'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cfa3fd84fe6640a08e66db30ba8c61fd'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'wait_time'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd022704b63cf4054b5328a3597100aa9'
                        key: {
                            sys_security_acl: 'fb2bbee44a4a45759fe96035ddd31285'
                            sys_user_role: {
                                id: '730642fb68044cca92d9cc84501f2352'
                                key: {
                                    name: 'x_679488_rideops.ride_ops_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'd063e5deb86c4903a85eae26cec97ef3'
                        key: {
                            cat_item: 'b1211c5315bd415eb382676b9b9f3863'
                            variable_set: 'NULL'
                            name: 'start_time'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd2a8c55ce5d64bfb8d802a1538e335a4'
                        key: {
                            list_id: {
                                id: '356f41fc7ac24da1839a6ae32e7dbf49'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'ride_lead'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd3389998f7db4350b69537f71094f532'
                        key: {
                            document_key: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd37aa3d1d1d440db8492a23cc155a5dc'
                        key: {
                            name: 'x_679488_rideops/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd70d35e207994558aa25af2bf0f82e19'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'result'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd7ac81d9f7854f2ba815d8c4d1dbce51'
                        key: {
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd8421ab8efdc44f08e85d26d60216502'
                        key: {
                            list_id: {
                                id: '356f41fc7ac24da1839a6ae32e7dbf49'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'park_zone'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'db3408a0b1934fda86950cf0a0b43dfd'
                        key: {
                            document_key: 'e0fe1797e54e449ab8e9bdfb49ec788f'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db6fedd6f59a4763891ddd9078bea670'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'maintenance_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dbef0768d0c3405084e3fe7f25c6611a'
                        key: {
                            sys_ui_section: {
                                id: '2b8b5c65364e464ea12ddef261f0a5b3'
                                key: {
                                    name: 'x_679488_rideops_ride_inspection'
                                    caption: 'Ride Inspection'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddd6222e31b443b2aaebe0ce91008bbb'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            value: 'frontier'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ddd6f2face3848e19657a6fe13ed9f7a'
                        key: {
                            sys_ui_section: {
                                id: '8a952af692754b269089091c3601a49d'
                                key: {
                                    name: 'x_679488_rideops_closure'
                                    caption: 'Closure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de01813da17b46e7a11130c8eec6245b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dec9330fc9954a858c5cd9b409d778eb'
                        key: {
                            document_key: '4304cf1bca25483cafdb4afafaf0a509'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'df2e99793e0045ef990c483c55f479db'
                        key: {
                            sys_ui_action: '72d27a255910408c84e537de4a527959'
                            sys_user_role: {
                                id: '730642fb68044cca92d9cc84501f2352'
                                key: {
                                    name: 'x_679488_rideops.ride_ops_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dfc6aca693664d819b803188f774ff74'
                        key: {
                            document_key: '1850b15f384a4fe79b00af06a309cf68'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e07214d3818c4b358e4a6c2b287fcd3d'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'thrill_level'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e172ebf268a44a0b8f352ad262d44c4b'
                        key: {
                            document_key: '2141ba00ee7d48238a64ab22702031d0'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e260d65912e242738b5056ff3ea9e75f'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'capacity'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'e3a3caee15d84be68d3a3e27d8348f51'
                        key: {
                            role: {
                                id: '730642fb68044cca92d9cc84501f2352'
                                key: {
                                    name: 'x_679488_rideops.ride_ops_manager'
                                }
                            }
                            contains: {
                                id: '10985e8637d94e80a45ccce04a996b64'
                                key: {
                                    name: 'x_679488_rideops.ride_inspector'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4084e0f74ea4b10875264fec6dc3cb8'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'ride_lead'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e5fb343f9a74400db07cbf3188fe5939'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e697f1f02d8e41b9b278151eb06b47c3'
                        key: {
                            document_key: '491a56e0badb42b6910aca0235e46079'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'e6a93b0128754658bf953289414e9d16'
                        key: {
                            cat_item: 'd59ea81d9c5d4d249cc714be8eb2d4a2'
                            variable_set: 'NULL'
                            name: 'description'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e71a56b95c29415c84dee0b0bc73d57c'
                        key: {
                            sys_security_acl: 'e1b803776f674972913cdd21cc45745e'
                            sys_user_role: {
                                id: '10985e8637d94e80a45ccce04a996b64'
                                key: {
                                    name: 'x_679488_rideops.ride_inspector'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                        key: {
                            name: 'x_679488_rideops_ride'
                            caption: 'Ride'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e809bba6b4f54fcf8279327ea79a0070'
                        key: {
                            document_key: 'e0b3df6b305a46ffb90ccb4ab4048cbf'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e8302f577b1d483796c138e64beb7185'
                        key: {
                            id: '2320e0f32eb849d7adccae877f759c8a'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'eff51694b4ca4578911db6ee5f5b4aec'
                        key: {
                            name: 'x_679488_rideops_closure'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f2628e7f157848b285e133470c81a6be'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f2d45151f2c74c6aa0a847c7b83ccdcf'
                        key: {
                            sys_ui_section: {
                                id: 'e7e7a1d7566b4cf1a2252b57c1f0cc26'
                                key: {
                                    name: 'x_679488_rideops_ride'
                                    caption: 'Ride'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manufacturer'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f53fb065d4fb4b4f88ead49634eb2d73'
                        key: {
                            name: 'x_679488_rideops_ride'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f55c0e93ab354fab9d0d9a324f91708e'
                        key: {
                            document_key: 'e0b3df6b305a46ffb90ccb4ab4048cbf'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f7421dcd562a4462b54b41ddcdcced09'
                        key: {
                            application_file: 'd37aa3d1d1d440db8492a23cc155a5dc'
                            source_artifact: 'a7d6a9dfc8724b6fbf5b78d28ccee8ae'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8373804907847faa8b744285e4b7e4e'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'result'
                            value: 'fail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f849cf42435b4250a0c222e7f8d2fb6f'
                        key: {
                            document_key: '2320e0f32eb849d7adccae877f759c8a'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'faa6002e77e94922b2690eb471ef1719'
                        key: {
                            id: '1850b15f384a4fe79b00af06a309cf68'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'fb1a19fc55784531a7f57b1696c1bc2b'
                        key: {
                            category: 'x_679488_rideops_ride_inspection'
                            prefix: 'INSP'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fd495866df084585b4a081192214789f'
                        key: {
                            document_key: '1627b0a1b432495c884d2eceae15107e'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                ]
            }
        }
    }
}
