import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '0e88cc71cc0d464aaf3a9dd800e079a9'
                    }
                    closure_teacups_storm: {
                        table: 'x_679488_rideops_closure'
                        id: '6dc2869a25af4f26bcc7b06ca757bad1'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'fd0c9b0ec91246aaaf38c143a2070e15'
                    }
                    ride_drop_tower: {
                        table: 'x_679488_rideops_ride'
                        id: '819e5325a03a4b0e919ba8d68cb6e2cb'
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
                    ride_teacups: {
                        table: 'x_679488_rideops_ride'
                        id: 'ee64efc609c94099b2201ee488f9c586'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice_set'
                        id: '03935cf4dafb48a1a83c0865dfb42e02'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'reason'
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
                        table: 'sys_dictionary'
                        id: '104952b0363b479c9b972941e3b0d7ed'
                        key: {
                            name: 'x_679488_rideops_closure'
                            element: 'ride'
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
                        table: 'sys_number'
                        id: '1bafefd03dea46939e75ddc755824736'
                        key: {
                            category: 'x_679488_rideops_closure'
                            prefix: 'CLS'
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
                        table: 'sys_choice_set'
                        id: '32f65a8cfb0f4b90871dae12f9cb3f34'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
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
                        table: 'sys_dictionary'
                        id: '37ab0aa1157942abb0fed1d91a4aa64e'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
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
                        table: 'sys_dictionary'
                        id: '414ae148c4bf4d889d70c4f4a6d5243f'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'NULL'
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
                        table: 'sys_dictionary'
                        id: '51c2bffd52b84fe28a31f9e9c3bf6050'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'min_height'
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
                        table: 'sys_db_object'
                        id: 'a579f1107d3b4f02a04727ba9ff1b5b8'
                        key: {
                            name: 'x_679488_rideops_closure'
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
                        table: 'sys_documentation'
                        id: 'aabf7b9571b5471d8a8b9fdd98424117'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'min_height'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: 'bc2f1ee14dfc4002ae878149b02c8c5c'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: 'c8c628b9de164b7dabc326014c5fde89'
                        key: {
                            name: 'x_679488_rideops_ride_inspection'
                            element: 'result'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: 'de01813da17b46e7a11130c8eec6245b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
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
                        table: 'sys_choice_set'
                        id: 'f2628e7f157848b285e133470c81a6be'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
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
                        table: 'sys_number'
                        id: 'fb1a19fc55784531a7f57b1696c1bc2b'
                        key: {
                            category: 'x_679488_rideops_ride_inspection'
                            prefix: 'INSP'
                        }
                    },
                ]
            }
        }
    }
}
