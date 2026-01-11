ESX = nil

Citizen.CreateThread(function()
    while ESX == nil do
        TriggerEvent('es_extended:getSharedObject', function(obj) ESX = obj end)
        Citizen.Wait(0)
    end
end)

local function SendNotification(message, type)
    if ESX ~= nil then
        ESX.ShowNotification(message, type)
    else
        BeginTextCommandThefeedPost('STRING')
        AddTextComponentSubstringPlayerName(message)
        EndTextCommandThefeedPostTicker(false, true)
    end
end

RegisterNetEvent('esx:playerLoaded')
AddEventHandler('esx:playerLoaded', function(xPlayer)
    ESX.PlayerData = xPlayer
end)

RegisterCommand('openloading', function()
    SendNUIMessage({ action = 'show' })
    SetNuiFocus(true, true)
end, false)

RegisterNUICallback('closeLoading', function(data, cb)
    SetNuiFocus(false, false)
    cb('ok')
end)

RegisterNUICallback('submitForm', function(data, cb)
    TriggerServerEvent('loadingScreen:submitVideo', data.videoUrl)
    cb('ok')
end)

RegisterNetEvent('loadingScreen:clientSendVideo')
AddEventHandler('loadingScreen:clientSendVideo', function(url, admin)
    SendNUIMessage({
        action = 'setVideo',
        url = url
    })
    if admin then
        SendNotification('Video loaded successfully.', 'success')
    end
end)

RegisterNetEvent('loadingScreen:clientError')
AddEventHandler('loadingScreen:clientError', function(msg)
    SendNotification(msg, 'error')
end)

RegisterNUICallback('requestCurrentVideo', function(data, cb)
    ESX.TriggerServerCallback('loadingScreen:getCurrentVideo', function(url)
        cb({ url = url })
    end)
end)

RegisterNetEvent('loadingScreen:forceClose')
AddEventHandler('loadingScreen:forceClose', function()
    SetNuiFocus(false, false)
    SendNUIMessage({ action = 'hide' })
end)

AddEventHandler('onResourceStart', function(resourceName)
    if (GetCurrentResourceName() ~= resourceName) then return end
    SendNUIMessage({ action = 'show' })
    SetNuiFocus(true, true)
end)

AddEventHandler('onResourceStop', function(resourceName)
    if (GetCurrentResourceName() ~= resourceName) then return end
    SetNuiFocus(false, false)
end)