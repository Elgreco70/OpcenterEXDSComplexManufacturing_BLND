/* Version 2.0.1, copyright (C) 2022, Siemens AG. All Rights Reserved. */
class SWAC_Exception {
    constructor(errorCode, ...rest) {
        this.message = '';
        this.toString = () => {
            return this.message;
        };
        SWAC_Exception.exceptionCodes = SWAC_Exception._exceptionCodesGetter();
        if (isNaN(errorCode)) {
            this.errorCode = -1;
            this.message = errorCode;
        }
        else {
            this.errorCode = errorCode;
            let codeMsg = SWAC_Exception.exceptionCodes[errorCode];
            /**
             * Exception message.
             *
             * @property message
             * @type String
             */
            this.message = 'Internal Error';
            if (codeMsg !== null && codeMsg !== undefined) {
                if (rest[0] !== undefined) {
                    codeMsg = codeMsg.replace('%%data%%', rest[0]);
                }
                this.message = codeMsg;
            }
        }
    }
    static _exceptionCodesGetter() {
        return {
            /**
             * Only one instance of SWAC.Hub is allowed.
             *
             * @property exceptionCodes.1000
             * @type Numeric
             */
            1000: 'Only one instance of SWAC.Hub is allowed.',
            /**
             * Component not found.
             *
             * @property exceptionCodes.1001
             * @type Numeric
             */
            1001: 'Component not found.',
            /**
            * Corresponding node does no longer exist.
            *
            * @property exceptionCodes.1002
            * @type Numeric
            */
            1002: 'Corresponding node does no longer exist.',
            /**
            * No compatible node for the given key.
            *
            * @property exceptionCodes.1003
            * @type Numeric
            */
            1003: 'No compatible node for the given key.',
            /**
            * No node for the given key.
            *
            * @property exceptionCodes.1004
            * @type Numeric
            */
            1004: 'No node for the given key.',
            /**
            * Data node with different flags already exist.
            *
            * @property exceptionCodes.1005
            * @type Numeric
            */
            1005: 'Data node with different flags already exist.',
            /**
            * Unable to set value on a structural node.
            *
            * @property exceptionCodes.1006
            * @type Numeric
            */
            1006: 'Unable to set value on a structural node.',
            /**
            * Handshake cannot be restarted.
            *
            * @property exceptionCodes.1007
            * @type Numeric
            */
            1007: 'Handshake cannot be restarted.',
            /**
            * Authorization handshake not active.
            *
            * @property exceptionCodes.1008
            * @type Numeric
            */
            1008: 'Authorization handshake not active.',
            /**
            * Handshake no longer active.
            *
            * @property exceptionCodes.1009
            * @type Numeric
            */
            1009: 'Handshake no longer active.',
            /**
            * Unable to add and set a sub-key for a data node.
            *
            * @property exceptionCodes.1010
            * @type Numeric
            */
            1010: 'Unable to add and set a sub-key for a data node.',
            /**
            * Permission denied.
            *
            * @property exceptionCodes.2001
            * @type Numeric
            */
            2001: 'Permission denied.',
            /**
            * Flags cannot be both Proxy and Stub'
            *
            * @property exceptionCodes.3001
            * @type Numeric
            */
            3001: 'Flags cannot be both Proxy and Stub.',
            /**
            * Invalid Key, key not nullable.'
            *
            * @property exceptionCodes.3002
            * @type Numeric
            */
            3002: 'Invalid Key, key not nullable.',
            /**
            * Invalid Key, key must be a string.
            *
            * @property exceptionCodes.3003
            * @type Numeric
            */
            3003: 'Invalid Key, key must be a string.',
            /**
            *Invalid Key. Not multiple key accepted.
            *
            * @property exceptionCodes.3004
            * @type Numeric
            */
            3004: 'Invalid Key. Not multiple key accepted.',
            /**
            * Invalid Key. Key cannot start/end with dot.
            *
            * @property exceptionCodes.3005
            * @type Numeric
            */
            3005: 'Invalid Key. Key cannot start/end with a dot.',
            /**
            * Invalid Key, key cannot be an empty string.
            *
            * @property exceptionCodes.3006
            * @type Numeric
            */
            3006: 'Invalid Key, key cannot be an empty string.',
            /**
            * Invalid flags.
            *
            * @property exceptionCodes.3007
            * @type Numeric
            */
            3007: 'Invalid flags.',
            /**
              * Value not validated
              *
              * @property exceptionCodes.3008
              * @type Numeric
              */
            3008: 'Value not validated.',
            /**
            * Flags of parent node is 'none', child node must have the same flags value
            *
            * @property exceptionCodes.3009
            * @type Numeric
            */
            3009: 'Flags of parent node is \'none\', child node must have the same flags value.',
            /**
            * DPC name is not valid. It contains not Alphanumeric characters and underscores are allowed.
            *
            * @property exceptionCodes.3010
            * @type Numeric
            */
            3010: 'DPC name is not valid. It contains not Alphanumeric characters only underscores are allowed.',
            /**
            * DPC bind function is not allowed with Shared Workers.
            *
            * @property exceptionCodes.3011
            * @type Numeric
            */
            3011: 'DPC bind function is not allowed with Shared Workers.',
            /**
            * 'Options not valid.'
            *
            * @property exceptionCodes.3012
            * @type Numeric
            */
            3012: 'Options not valid.',
            /**
            * The value to merge should be of the same type of the original property.
            *
            * @property exceptionCodes.3013
            * @type Numeric
            */
            3013: 'The value to merge should be of the same type of the original property.',
            /**
            * Operation not supported'.
            *
            * @property exceptionCodes.3014
            * @type Numeric
            */
            3014: 'Operation not supported.',
            /**
            * Value rejected by user validator.
            *
            * @property errorCodes.3015
            * @type Numeric
            */
            3015: 'Value rejected by user validator.',
            /**
            * Parameter not valid.
            *
            * @property errorCodes.3016
            * @type Numeric
            */
            3016: 'Parameter not valid.',
            /**
            * The specified path does not exist.
            *
            * @property errorCodes.3017
            * @type Numeric
            */
            3017: 'The specified path does not exist %%data%%',
            /**
              * Converter function exception.
              *
              * @property exceptionCodes.4001
              * @type Numeric
              */
            4001: 'Converter function exception.',
            /**
              * Transaction is not supported.
              *
              * @property exceptionCodes.5001
              * @type Numeric
              */
            5001: 'Transaction is not supported.',
            /**
              * SWAC 1.X.X version detected, no support for instanceName.
              *
              * @property exceptionCodes.6001
              * @type Numeric
              */
            6001: 'SWAC 1.X.X version detected, no support for instanceName.',
            /**
              * SWAC 1.X.X version detected, no support for minVersion [%%data%%].
              *
              * @property exceptionCodes.6002
              * @type Numeric
              */
            6002: 'SWAC 1.X.X version detected, no support for minVersion [%%data%%].',
            /**
              * No compatible SWAC version for Instance name [%%data%%].
              *
              * @property exceptionCodes.6003
              * @type Numeric
              */
            6003: 'No compatible SWAC version for Instance name [%%data%%].',
            /**
              * No compatible SWAC version for default Instance name.
              *
              * @property exceptionCodes.6004
              * @type Numeric
              */
            6004: 'No compatible SWAC version for default Instance name.'
        };
    }
}
SWAC_Exception.exceptionCodes = null;

class SWAC_Guid {
    constructor() {
        /**
        * Creates a valid GUID
        *
        * @method generate
        * @return {String} Returns a valid GUID
        */
        this.generate = function () {
            function _s4() {
                return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
            }
            return (_s4() + _s4() + '-' + _s4() + '-4' + _s4().substr(0, 3) + '-' + _s4() + '-' + _s4() + _s4() + _s4()).toLowerCase();
        };
    }
}

class SWAC_Defer {
    constructor() {
        /**
        * Invoking fulfill method of defer object causes execution of success callback function associated to its promise
        *
        * @method fulfill
        * @param {Object} value The object is passed like input parameter to success callback function of promise
        */
        this.fulfill = (value) => {
            if (this.promise['status'] === 'pending') {
                setTimeout(() => {
                    this.promise['status'] = 'fulfilled';
                    if (this._internalResolve) {
                        this._internalResolve(value);
                    }
                }, 0);
            }
        };
        /**
         * Invoking reject method of defer object causes execution of fail callback function associated to its promise
         *
         * @method reject
         * @param {Object} reason The object is passed like input parameter to fail callback function of promise
         */
        this.reject = (reason) => {
            if (this.promise['status'] === 'pending') {
                setTimeout(() => {
                    this.promise['status'] = 'rejected';
                    if (this._internalReject) {
                        this._internalReject(reason);
                    }
                }, 0);
            }
        };
        this._internalResolve = null;
        this._internalReject = null;
        this.promise = new Promise((resolve, reject) => {
            this._internalResolve = resolve;
            this._internalReject = reject;
        });
        this.promise.catch(function () { });
        this.promise['status'] = 'pending';
    }
}

var SWAC_Flags;
(function (SWAC_Flags) {
    /**
     * No type
     *
     * @property None
     * @type Numeric
     * @default 0
     */
    SWAC_Flags[SWAC_Flags["None"] = 0] = "None";
    /**
     * Is a Proxy
     *
     * @property Proxy
     * @type Numeric
     * @default 128
     */
    SWAC_Flags[SWAC_Flags["Proxy"] = 128] = "Proxy";
    /**
     * Is a Stub
     *
     * @property Stub
     * @type Numeric
     * @default 256
     */
    SWAC_Flags[SWAC_Flags["Stub"] = 256] = "Stub";
})(SWAC_Flags || (SWAC_Flags = {}));

var SWAC_Permissions;
(function (SWAC_Permissions) {
    /**
     * No permission
     *
     * @property None
     * @type Numeric
     * @default 0
     */
    SWAC_Permissions[SWAC_Permissions["None"] = 0] = "None";
    /**
     * Read permission
     *
     * @property Read
     * @type Numeric
     * @default 1
     */
    SWAC_Permissions[SWAC_Permissions["Read"] = 1] = "Read";
    /**
     * Write permission
     *
     * @property Write
     * @type Numeric
     * @default 2
     */
    SWAC_Permissions[SWAC_Permissions["Write"] = 2] = "Write";
})(SWAC_Permissions || (SWAC_Permissions = {}));

class SWAC_Logging {
    constructor(SWAC) {
        this.Level = {
            /**
             * External log level
             *
             * @property External
             * @type Numeric
             * @default 0
             */
            External: 0,
            /**
             * Internal log level
             *
             * @property Internal
             * @type Numeric
             * @default 1
             */
            Internal: 1
        };
        this.log = (msg, logLevel) => {
            if ((SWAC.Config.LevelLog > -1) && window.console) {
                if (SWAC.Config.LevelLog >= logLevel) {
                    if (logLevel === this.Level.Internal) {
                        msg = 'SWAC: ' + msg;
                    }
                    window.console.log(msg);
                }
            }
        };
    }
}

class SWAC_EventProxy {
    constructor(subscribed) {
        this._subscribed = [];
        /**
         * Method to subscribe to an event
         *
         * @method subscribe
         * @param {Function} callback Function to call when event is raised
         */
        this.subscribe = (clb) => {
            this._subscribed.push(clb);
        };
        /**
        * Method to unsubscribe to an event
        *
        * @method unsubscribe
        * @param {Function} callback Function to remove from subscribe events list
        */
        this.unsubscribe = (callBack) => {
            let idCallB = this._subscribed.indexOf(callBack);
            if (idCallB !== -1) {
                this._subscribed.splice(idCallB, 1);
            }
        };
        this._subscribed = subscribed;
    }
}
class SWAC_Publisher {
    constructor(eventName) {
        this._subscribed = [];
        this.notify = (data, isAsync) => {
            let localSub = this._subscribed.slice(), i, caller = (counter) => {
                if (!data || data.type !== this._eventName) {
                    localSub[counter].call(null, { type: this._eventName, data: data });
                }
                else {
                    localSub[counter].call(null, data);
                }
            }, asyncCaller = (counter) => {
                setTimeout(function () { caller(counter); }, 0);
            };
            for (i = 0; i < localSub.length; i++) {
                try {
                    if (isAsync) {
                        asyncCaller(i);
                    }
                    else {
                        caller(i);
                    }
                }
                catch (e) { }
            }
            return localSub.length;
        };
        this.event = new SWAC_EventProxy(this._subscribed);
        this._eventName = eventName;
    }
}
var SWAC_Eventing;
(function (SWAC_Eventing) {
    class EventProxy extends SWAC_EventProxy {
    }
    SWAC_Eventing.EventProxy = EventProxy;
    class Publisher extends SWAC_Publisher {
    }
    SWAC_Eventing.Publisher = Publisher;
})(SWAC_Eventing || (SWAC_Eventing = {}));

class SWAC_internalUtils {
    constructor() {
        this.estractParameters = SWAC_internalUtils._estractParameters;
        this.checkPath = SWAC_internalUtils._checkPath;
        this.getRealComponentName = SWAC_internalUtils._getRealComponentName;
        this.checkVersion = SWAC_internalUtils._checkVersion;
        this.getItemFromSessionStorage = SWAC_internalUtils._getItemFromSessionStorage;
    }
    getBootObj() {
        var _bootObj = null;
        let window = self;
        if (window.hasOwnProperty("SWACBoot")) {
            _bootObj = window["SWACBoot"];
        }
        else if (window.hasOwnProperty("WebCC")) {
            _bootObj = window["WebCC"];
        }
        else if (window.hasOwnProperty("SWAC") && window["SWAC"].hasOwnProperty("BootInstance")) {
            _bootObj = window["SWAC"].BootInstance;
        }
        return _bootObj;
    }
    ;
    getFullName() {
        var _bootObj = this.getBootObj();
        if (_bootObj && typeof _bootObj._internal !== 'undefined' && _bootObj._internal.containerInfo && _bootObj._internal.containerInfo.details && _bootObj._internal.containerInfo.details.path) {
            var p = _bootObj._internal.containerInfo.details.path;
            return p.slice(0);
        }
        else if (window.name.length > 0) { // when hosted in a "not SWAC" iframe this is a problem
            return [window.name];
        }
        else if (!_bootObj) { // no boot loaded ... I'm the root ... or maybe the boot will be loaded later
            return ['<root>'];
        }
        return null;
    }
    ;
    static _estractParameters(theFunction) {
        var bComment = false, lComment = false, ignoreTill = '', functionFound = false, i = 1, reservedF = 'function', retV = [], currParam = '', startCapture = false, parenthesisNum = 0, str = '', addParam = function () {
            var trimmedPar = currParam.trim();
            if (trimmedPar.length > 0) {
                retV.push(trimmedPar);
                currParam = '';
            }
        };
        if (typeof theFunction === 'function') {
            str = '  ' + theFunction + '        '; // a couple of additional chars on start and end are for str[i-n] && str[i+'function'.length]
            while (i < str.length) {
                if (ignoreTill.length > 0) {
                    if (str[i] === ignoreTill && str[i - 1] !== '\\') {
                        ignoreTill = '';
                    }
                }
                else if (bComment) {
                    if (str[i] === '*' && str[i + 1] === '/') {
                        i++;
                        bComment = false;
                    }
                }
                else if (lComment) {
                    if (str[i + 1] === '\n' || str[i + 1] === '\r' || str[i + 1].charCodeAt(0) === 10) {
                        lComment = false;
                    }
                }
                else if (str[i] === '"' || str[i] === '\'') {
                    ignoreTill = str[i];
                    addParam();
                }
                else if (str[i] === '/') {
                    if (str[i + 1] === '*') {
                        bComment = true;
                    }
                    else if (str[i + 1] === '/') {
                        lComment = true;
                    }
                    else {
                        ignoreTill = '/';
                    }
                    addParam();
                }
                else {
                    if (!functionFound) {
                        if (str[i] === 'f' && str[i - 1] !== '\\' && (str.length - i) >= reservedF.length && str.substr(i, reservedF.length) === reservedF) { //function
                            i += reservedF.length; // skip 'function'
                            functionFound = true;
                        }
                        else if (str[i] === '(') { // arrow function with parenthesis
                            functionFound = true;
                            continue; // '('  will be evaluated again below increasing parenthesisNum
                        }
                        else if (str[i].trim().length > 0) { //arrow function with 1 param
                            functionFound = true;
                            startCapture = true; // do not wait for '('
                            continue; // character will be evaluated again below
                        }
                    }
                    else {
                        // assumption: default param value in arrow function requires the '(' to incapsulate also single parameter
                        if (parenthesisNum <= 1 && (str[i] === ')' || (str[i] === '=' && str[i + 1] === '>'))) { // end of search
                            addParam();
                            break;
                        }
                        else if (str[i] === ',' && str[i - 1] !== '\\') { // param separator
                            addParam();
                            startCapture = true;
                        }
                        else if (str[i] === '(') {
                            if (retV.length === 0) { // check to exclude '(' in default param value expression
                                startCapture = true;
                            }
                            parenthesisNum++;
                        }
                        else if (str[i] === ')') { // check for exclude '(' in default param value expression
                            parenthesisNum--;
                        }
                        else if (str[i] === '=' && str[i - 1] !== '\\') { // param default value, stop Capture
                            addParam();
                            startCapture = false; // stop capturing till ',', ')' or '=>'
                        }
                        else if (startCapture && str[i].trim().length > 0) {
                            currParam += str[i];
                        }
                    }
                }
                i++;
            }
        }
        else {
            return null; //not a function
        }
        return retV;
    }
    ;
    static _checkPath(obj, path) {
        var pathItems = path.match(/[^(\.|\'|\"|\[|\])]+/g);
        if (pathItems) {
            for (var i = 0; i < pathItems.length; i++) {
                if (obj.hasOwnProperty(pathItems[i])) {
                    obj = obj[pathItems[i]];
                }
                else {
                    return false;
                }
            }
        }
        return true;
    }
    ;
    static _getRealComponentName(name) {
        var retVal = name;
        if (name.length >= 40) {
            if ((name[0] === '<') &&
                (name[name.length - 22] === '4') &&
                (name[name.length - 38] === '>') &&
                (name[name.length - 37] === '_')) {
                retVal = name.substring(1, name.lastIndexOf('>'));
            }
        }
        return retVal;
    }
    ;
    static _checkVersion(version, compareVersion) {
        var splitVersion = [], splitCompareVersion = [], versionNumber = 0, compareVersionNumber = 0;
        if (typeof version !== 'string' || typeof compareVersion !== 'string') {
            return -1;
        }
        if (version.indexOf('-') !== -1) {
            version = version.split('-')[0];
        }
        if (compareVersion.indexOf('-') !== -1) {
            compareVersion = compareVersion.split('-')[0];
        }
        splitVersion = version.split('.');
        splitCompareVersion = compareVersion.split('.');
        versionNumber = parseInt(splitVersion[0]);
        compareVersionNumber = parseInt(splitCompareVersion[0]);
        if (versionNumber > compareVersionNumber) {
            return 1;
        }
        else if (versionNumber < compareVersionNumber) {
            return -1;
        }
        versionNumber = versionNumber * 1000000 + parseInt(splitVersion[1]) * 1000 + parseInt(splitVersion[2]);
        compareVersionNumber = compareVersionNumber * 1000000 + parseInt(splitCompareVersion[1]) * 1000 + parseInt(splitCompareVersion[2]);
        if (versionNumber > compareVersionNumber) {
            return 1;
        }
        else if (versionNumber < compareVersionNumber) {
            return -1;
        }
        return 0;
    }
    ;
    static _getItemFromSessionStorage(key) {
        var _retVal = {
            found: false,
            value: null,
            type: null
        }, _value = null;
        try {
            _value = window.sessionStorage.getItem(key);
        }
        catch (e) {
            return _retVal;
        }
        if (_value !== null) {
            _retVal.found = true;
            try {
                _retVal.value = JSON.parse(_value);
                _retVal.type = typeof _retVal.value;
            }
            catch (ex) {
                _retVal.value = _value;
                _retVal.type = 'string';
            }
        }
        return _retVal;
    }
    ;
}
SWAC_internalUtils.estractParameters = SWAC_internalUtils._estractParameters;
SWAC_internalUtils.checkPath = SWAC_internalUtils._checkPath;
SWAC_internalUtils.getRealComponentName = SWAC_internalUtils._getRealComponentName;
SWAC_internalUtils.checkVersion = SWAC_internalUtils._checkVersion;
SWAC_internalUtils.getItemFromSessionStorage = SWAC_internalUtils._getItemFromSessionStorage;

class SWAC_Reason {
    constructor(errorCode, data) {
        this.reasonCode = 0;
        let errorCodes = SWAC_Reason._errorCodesGetter();
        if (isNaN(errorCode)) {
            this.reasonCode = -1;
            this.message = errorCode;
        }
        else {
            this.reasonCode = errorCode;
            let codeMsg = errorCodes[errorCode];
            this.message = '';
            if (codeMsg !== null && codeMsg !== undefined) {
                if (data !== undefined) {
                    if (typeof data === 'string') {
                        codeMsg = codeMsg.replace('%%data%%', data);
                        if (errorCode >= 13000 && errorCode < 14000) {
                            this.data = data;
                        }
                    }
                    else {
                        this.data = data;
                    }
                }
                this.message = codeMsg;
            }
        }
    }
    static _errorCodesGetter() {
        return {
            /**
            * Handshake time-out expired. (SWAC.Config.TimeOuts.Authentication.Handshake)
            *
            * @property _errorCode.10001
            * @type Numeric
            */
            10001: 'Handshake time-out expired. (SWAC.Config.TimeOuts.Authentication.Handshake)',
            /**
            * Time-out expired. (SWAC.Config.TimeOuts.Internal)
            *
            * @property errorCodes.11001
            * @type Numeric
            */
            11001: 'Time-out expired. (SWAC.Config.TimeOuts.Internal) %%data%%',
            /**
            * Time-out expired. (SWAC.Config.TimeOuts.Proxy.Functions)
            *
            * @property errorCodes.11002
            * @type Numeric
            */
            11002: 'Time-out expired. (SWAC.Config.TimeOuts.Proxy.Functions)',
            /**
            * Time-out expired. (SWAC.Config.TimeOuts.Remove)
            *
            * @property errorCodes.11004
            * @type Numeric
            */
            11004: 'Time-out expired. (SWAC.Config.TimeOuts.Remove)',
            /**
            * Time-out expired. (SWAC.Config.TimeOuts.CleanUp)
            *
            * @property errorCodes.11005
            * @type Numeric
            */
            11005: 'Time-out expired. (SWAC.Config.TimeOuts.CleanUp)',
            /**
            * Unhandled time-out expired.
            *
            * @property errorCodes.11006
            * @type Numeric
            */
            11006: 'Unhandled time-out expired.',
            /**
            * Invalid target.
            *
            * @property errorCodes.11007
            * @type Numeric
            */
            11007: 'Invalid target.',
            /**
            * Result message rejected.
            *
            * @property errorCodes.11008
            * @type Numeric
            */
            11008: 'Result message rejected.',
            /**
            * Container unreachable.
            *
            * @property errorCodes.11011
            * @type Numeric
            */
            11011: 'Container unreachable.',
            /**
            * Component not found.
            *
            * @property errorCodes.11013
            * @type Numeric
            */
            11013: 'Component not found.',
            /**
            * Error creating Iframe.
            *
            * @property errorCodes.11014
            * @type Numeric
            */
            11014: 'Error creating Iframe.',
            /**
            * Service not found.
            *
            * @property errorCodes.12001
            * @type Numeric
            */
            12001: 'Service not found.',
            /**
            * Invalid Component.
            *
            * @property errorCodes.13001
            * @type Numeric
            */
            13001: 'Invalid Component.',
            /**
            * Component needs to be UI.
            *
            * @property errorCodes.13002
            * @type Numeric
            */
            13002: 'Component needs to be UI.',
            /**
            * Component already present in registry.
            *
            * @property errorCodes.13003
            * @type Numeric
            */
            13003: 'Component %%data%% is already defined.',
            /**
            * Error creating Iframe.
            *
            * @property errorCodes.13005
            * @type Numeric
            */
            13005: 'Error creating Iframe.',
            /**
            * Error during component/s creation.
            *
            * @property errorCodes.13006
            * @type Numeric
            */
            13006: 'Error during component/s creation.',
            /**
            * Time-out expired during IFrame creation. (SWAC.Config.TimeOuts.Create)
            *
            * @property errorCodes.13007
            * @type Numeric
            */
            13007: 'Time-out expired during IFrame creation. (SWAC.Config.TimeOuts.Create)',
            /**
            * Container.create: Wrong argument(s).
            *
            * @property errorCodes.13008
            * @type Numeric
            */
            13008: 'Container.create: Wrong argument(s).',
            /**
            * Aborted by the user.
            *
            * @property errorCodes.13009
            * @type Numeric
            */
            13009: 'Aborted by the user.',
            /**
            * Component has been discarded.
            *
            * @property errorCodes.13010
            * @type Numeric
            */
            13010: 'Component has been discarded.',
            /**
            * Time-out expired. (beginClose Time-out)
            *
            * @property errorCodes.13011
            * @type Numeric
            */
            13011: 'Time-out expired. (beginClose Time-out)',
            /**
            * method not supported.
            *
            * @property errorCodes.13014
            * @type Numeric
            */
            13014: 'Method not supported.',
            /**
            * Specified component/s does/do not exist.
            *
            * @property errorCodes.13015
            * @type Numeric
            */
            13015: 'Specified component/s does/do not exist.',
            /**
            * Interface not found.
            *
            * @property errorCodes.14001
            * @type Numeric
            */
            14001: 'Interface not found.',
            /**
            * Timeout parameter is not a number.
            *
            * @property errorCodes.15001
            * @type Numeric
            */
            15001: 'Timeout parameter is not a number.',
            /**
            * Redirect detected. Component has been removed.
            *
            * @property errorCodes.15003
            * @type Numeric
            */
            15003: 'Redirect detected. Component has been removed.',
            /**
            * Dual boot detected. Component has been removed.
            *
            * @property errorCodes.15004
            * @type Numeric
            */
            15004: 'Dual boot detected. Component has been removed.',
            /**
            * Component integrity is compromised. Component has been removed.
            *
            * @property errorCodes.15005
            * @type Numeric
            */
            15005: 'Component integrity is compromised. Component has been removed.',
            /**
            * Event management is not supported.
            *
            * @property errorCodes.16001
            * @type Numeric
            */
            16001: 'Event management is not supported.',
            /**
            * Event is not supported.
            *
            * @property errorCodes.16002
            * @type Numeric
            */
            16002: 'Event is not supported.',
            /**
            * Value rejected by user validator.
            *
            * @property errorCodes.17000
            * @type Numeric
            */
            17000: 'Value rejected by user validator.',
            /**
            * Permission denied.
            *
            * @property errorCodes.17001
            * @type Numeric
            */
            17001: 'Permission denied.',
            /**
            * Corresponding node does no longer exist.
            *
            * @property errorCodes.17002
            * @type Numeric
            */
            17002: 'Corresponding node does no longer exist.',
            /**
            * Unable to add and set a sub-key for a data node.
            *
            * @property errorCodes.17003
            * @type Numeric
            */
            17003: 'Unable to add and set a sub-key for a data node.',
            /**
            * Unable to set value on a structural node.
            *
            * @property errorCodes.17004
            * @type Numeric
            */
            17004: 'Unable to set value on a structural node.',
            /**
            * Internal error.
            *
            * @property errorCodes.17005
            * @type Numeric
            */
            17005: 'Internal error.',
            /**
            * Corresponding node does not exist.
            *
            * @property errorCodes.17006
            * @type Numeric
            */
            17006: 'Corresponding node does not exist.',
            /**
            * Transaction aborted due to validation
            *
            * @property errorCodes.17007
            * @type Numeric
            */
            17007: 'Transaction aborted due to validation.',
            /**
            * Transaction is not active
            *
            * @property errorCodes.17008
            * @type Numeric
            */
            17008: 'Transaction is not active.',
            /**
            * No actions to commit
            *
            * @property errorCodes.17009
            * @type Numeric
            */
            17009: 'No actions to commit.',
            /**
            * Unable to cancel the transaction
            *
            * @property errorCodes.17010
            * @type Numeric
            */
            17010: 'Unable to cancel the transaction.',
            /**
            * Unable to add the specified DPC
            *
            * @property errorCodes.17011
            * @type Numeric
            */
            17011: 'Unable to add the specified DPC.',
            /**
            * Unable to remove the specified DPC
            *
            * @property errorCodes.17012
            * @type Numeric
            */
            17012: 'Unable to remove the specified DPC.',
            /**
            * Transaction canceled due to Component removal.
            *
            * @property errorCodes.17013
            * @type Numeric
            */
            17013: 'Transaction canceled due to Component removal.',
            /**
            * Transaction is not supported.
            *
            * @property errorCodes.17014
            * @type Numeric
            */
            17014: 'Transaction is not supported.',
            /**
            * Bind function is not supported in Shared Worker.
            *
            * @property errorCodes.17015
            * @type Numeric
            */
            17015: 'Bind function is not supported in Shared Worker.',
            /**
            * Options not valid.
            *
            * @property errorCodes.17016
            * @type Numeric
            */
            17016: 'Options not valid.',
            /**
            * Invalid Key.
            *
            * @property errorCodes.17017
            * @type Numeric
            */
            17017: 'Invalid Key.',
            /**
            * Operation not supported.
            *
            * @property errorCodes.17018
            * @type Numeric
            */
            17018: 'Operation not supported.',
            /**
            * The specified path does not exist.
            *
            * @property errorCodes.17019
            * @type Numeric
            */
            17019: 'The specified path does not exist %%data%%',
            /**
            * Wrong parameter, all array elements should be thenable.
            *
            * @property errorCodes.18000
            * @type Numeric
            */
            18000: 'Wrong parameter, all array elements should be thenable.',
            /**
            * Wrong parameter, method parameter must be an array with at least one thenable.
            *
            * @property errorCodes.18001
            * @type Numeric
            */
            18001: 'Wrong parameter, method parameter must be an array with at least one thenable.',
            /**
            * Wrong parameter.
            *
            * @property errorCodes.18002
            * @type Numeric
            */
            18002: 'Wrong parameter.',
            /**
            * Operation already in progress.
            *
            * @property errorCodes.18003
            * @type Numeric
            */
            18003: 'Operation already in progress.',
            /**
            * Extension could not be loaded. Creation stopped on first failure.
            *
            * @property errorCodes.19000
            * @type Numeric
            */
            19000: 'Extension %%data%% could not be loaded. Creation stopped on first failure.',
            /**
            * Component must be a javascript object.
            *
            * @property errorCodes.19001
            * @type Numeric
            */
            19001: 'Component must be a javascript object.',
            /**
            * Expose already called.
            *
            * @property errorCodes.19002
            * @type Numeric
            */
            19002: 'Expose already called.',
            /**
            * Component has been disconnected.
            *
            * @property errorCodes.20000
            * @type Numeric
            */
            20000: 'Component has been disconnected.',
            /**
            * Timeout expired. Component has been removed.
            *
            * @property errorCodes.20001
            * @type Numeric
            */
            20001: 'Timeout expired. Component has been removed.',
            /**
            * %%data%%
            *
            * @property errorCodes.30000
            * @type Numeric
            */
            30000: '%%data%%',
            /**
            * SWAC 1.X.X version detected, kit instance compromised.
            *
            * @property errorCodes.40000
            * @type Numeric
            */
            40000: 'SWAC 1.X.X version detected, current instance is compromised.',
        };
    }
    toString() {
        return this.message;
    }
    ;
}

function SWAC_dpcDataFactory(SWAC) {
    return class SWAC_DPC_Data {
        constructor(parent, uuid, flags, key, value, type) {
            this._parent = null;
            this._onRemoved = new SWAC.Eventing.Publisher('onRemoved');
            this._onBeforeValueChanged = new SWAC.Eventing.Publisher('onBeforeValueChanged');
            /**
            * Fired when data node is removed
            *
            * @event onRemoved
            * @param {Object} data Object with 'key' property related to the removed data node
            */
            this.onRemoved = this._onRemoved.event;
            /**
            * Fired when data node is going to be changed
            *
            * @event onBeforeValueChanged
            * @param {Object} validateObj  validatedObj Object containing the following properties: key, currentValue, value and reject
            * <br/>key is the key of data node
            * <br/>currentValue is the current value of data node before updating
            * <br/>value is the new value to set into data node
            * <br/>reject is a boolean that specifies if value can be accepted or not
            */
            this.onBeforeValueChanged = this._onBeforeValueChanged.event;
            this.matchPropIndex = function (pathString) {
                let localS = pathString ? pathString.trim() : '', retVal = { error: false, value: null }, subPath = '', i;
                if (localS.length > 0) {
                    // check [ followed only by ['"',"'",number]
                    for (i = 0; i < localS.length - 1 && !retVal.error; i++) {
                        if (localS[i] === '[') {
                            subPath = localS.substring(i + 1).trim();
                            if (subPath.length === 0 || !(subPath[0] === '"' || subPath[0] === '\'' || !isNaN(subPath[0]))) {
                                retVal.error = true;
                                retVal.errorValue = '[' + subPath;
                            }
                        }
                    }
                    if (!retVal.error) {
                        // check ] followed only by [".","["]
                        for (i = 0; i < localS.length - 1 && !retVal.error; i++) {
                            if (localS[i] === ']') {
                                subPath = localS.substring(i + 1).trim();
                                if (subPath.length > 0 && !(subPath[0] === '.' || subPath[0] === '[')) {
                                    retVal.error = true;
                                    retVal.errorValue = ']' + subPath;
                                }
                            }
                        }
                        if (!retVal.error) {
                            let allStrings = [].concat(localS.match(/"([^"]+)"/g) || [], localS.match(/'([^']+)'/g) || []);
                            // replace all string
                            let newPath = allStrings.reduce((acc, val, index) => {
                                return acc.replace(val, '#' + index + '#'); //substitute with placeholder
                            }, localS);
                            // chek number between . and out of []
                            let path = newPath.match(/[^(\.)]+/g); // match only "."
                            if (path) {
                                path = path.filter((elem) => {
                                    elem = elem.indexOf('[') !== -1 ? elem.substring(0, elem.indexOf('[')) : elem; // before bracket
                                    return new RegExp(/^[^a-zA-Z_$]|[^0-9a-zA-Z_$]/).test(elem); // invalid var name
                                });
                                if (path.length > 0) {
                                    retVal.error = true;
                                    retVal.errorValue = path[0];
                                }
                            }
                            if (!retVal.error) {
                                path = newPath.match(/[^(\.|\[|\])]+/g); // match ".[]"
                                if (allStrings.length > 0) {
                                    let counter = 0;
                                    path = path.map((elem) => {
                                        if (elem === ('#' + counter + '#')) { // placeholder -> replace with original string
                                            counter++;
                                            return JSON.parse(allStrings[counter - 1]); /// parse remove "" or ''
                                        }
                                        return elem;
                                    });
                                }
                                retVal.value = path;
                            }
                        }
                    }
                }
                return retVal;
            };
            this._mine = (uuid) => {
                if (this._uuid === uuid) {
                    return true;
                }
                return false;
            };
            this._mustForward = (uuid) => {
                // Created by current accessor and on proxy side
                return (!this._mine(uuid) && (this._isProxy || this._isStub));
            };
            this._forward = (key, action, content) => {
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['forward']) {
                    return this._parent._internal.forward(key, action, content);
                }
            };
            this._getflags = () => {
                return this._flags;
            };
            this._get = (uuid) => {
                if ((this._mine(uuid)) || ((this._getflags() & SWAC.DPC.Permissions.Read) === SWAC.DPC.Permissions.Read)) {
                    if (this._isProxy && this._mustForward(uuid)) {
                        return this._forward(this._key, 'get', {});
                    }
                    return (typeof this._value === 'object' ? JSON.parse(JSON.stringify(this._value)) : this._value);
                }
                else {
                    throw new SWAC.AccessViolationException(2001);
                }
            };
            /**
            * Gets data value of data node
            *
            * @method get
            * @param  {String} uuid User ID
            * @return {Object} Return object value present in data node or an exception if Permission is denied.
            */
            this.get = this._get;
            this._getPublicNode = () => {
                var res = null;
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['getPublicNode']) {
                    res = this._parent._internal.getPublicNode();
                }
                return res;
            };
            this._fireOnBeforeValueChanged = (validateObj) => {
                var currentValue = validateObj.currentValue, currentKey = validateObj.key, value = validateObj.value;
                this._onBeforeValueChanged.notify(validateObj);
                if ((validateObj.reject === null) || (validateObj.reject === undefined)) {
                    validateObj.reject = false;
                }
                if ((validateObj.value === null) || (validateObj.value === undefined)) {
                    validateObj.value = value;
                }
                if (!validateObj.reject) {
                    if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnBeforeValueChanged']) {
                        validateObj.currentValue = currentValue;
                        validateObj.key = currentKey;
                        this._parent._internal.fireOnBeforeValueChanged(validateObj);
                    }
                }
            };
            this._onValueChanged = new SWAC.Eventing.Publisher('onValueChanged');
            this._fireOnValueChanged = (value, oldValue, path) => {
                var clonedValue = typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value, retParamObj = { key: this._key, relativeKey: this._key, value: clonedValue, oldValue: oldValue }, publicNode;
                if (path) {
                    retParamObj.path = path;
                }
                publicNode = this._getPublicNode();
                if (publicNode) {
                    if (publicNode.transactionId && (publicNode.transactionState === 'run')) {
                        retParamObj["transactionId"] = publicNode.transactionId;
                    }
                }
                this._onValueChanged.notify(retParamObj);
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnValueChanged']) {
                    this._parent._internal.fireOnValueChanged(this._key, clonedValue, oldValue, this._key, path);
                }
            };
            this._set = (uuid, value, ...rest) => {
                var oldValue, evtParam = null, publicNode = null, validatedObj = {
                    key: this._key,
                    relativeKey: this._key,
                    value: (typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value),
                    currentValue: this._value,
                    reject: false
                }, path = rest[0];
                publicNode = this._getPublicNode();
                if (!this._isProxy) {
                    this._fireOnBeforeValueChanged(validatedObj);
                }
                if (path) {
                    validatedObj.path = path;
                }
                if (!validatedObj.reject) {
                    if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                        if (path && !SWAC.DPC.Node._equals(validatedObj.value, value)) {
                            path = '';
                        }
                        if (this._mustForward(uuid) || !this._isProxy) {
                            evtParam = { value: (this._isProxy || (publicNode && publicNode.addDpcValues)) ? validatedObj.value : null, goFromContainer: true };
                            if (!this._isProxy) {
                                evtParam.flags = this._flags;
                                evtParam.type = this._type;
                                evtParam.diffPath = path;
                            }
                            this._forward(this._key, 'set', evtParam);
                        }
                        if (this._isProxy) {
                            if (this._mine(uuid) || (publicNode && publicNode.componentVersion && (publicNode.componentVersion === '1.0.0'))) {
                                if (publicNode && publicNode.addDpcValues) {
                                    oldValue = this._value;
                                    this._value = validatedObj.value;
                                    this._fireOnValueChanged(this._value, oldValue, path);
                                }
                                else {
                                    this._fireOnValueChanged(undefined, undefined, path);
                                }
                            }
                        }
                        else {
                            oldValue = this._value;
                            this._value = validatedObj.value;
                            this._fireOnValueChanged(this._value, oldValue, path);
                        }
                    }
                    else {
                        throw new SWAC.AccessViolationException(2001);
                    }
                }
            };
            /**
             * Sets data value of data node
             *
             * @method set
             * @param  {String} uuid User ID
             * @param  {Object} value Object to insert in data node
             */
            this.set = this._set;
            this._beginSet = (uuid, value, ignoreTransaction, ...rest) => {
                var oldValue, diffPath = rest[0], res = new SWAC.Defer(), validatedObj = {
                    key: this._key,
                    relativeKey: this._key,
                    value: (typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value),
                    currentValue: this._value,
                    reject: false
                }, locPromise = null, evtParam = null, publicNode = this._getPublicNode();
                if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                    if (publicNode && publicNode.transactionState === 'start' && !ignoreTransaction) {
                        // Transaction in progress, beginSet added to queue
                        this._forward(this._key, 'addQueue', { value: value, flags: this._flags, type: this._type, promise: res });
                        return res.promise;
                    }
                    if (this._isProxy) {
                        // Container side
                        locPromise = this._forward(this._key, 'beginset', { value: validatedObj.value, goFromContainer: true });
                        return locPromise.then(function (data) {
                            var obj = data;
                            if (!obj.modified) {
                                obj['data'] = value;
                            }
                            return obj;
                        }, function (reason) {
                            throw reason;
                        });
                    }
                    else {
                        // Component side
                        if (diffPath) {
                            validatedObj.path = diffPath;
                        }
                        this._fireOnBeforeValueChanged(validatedObj);
                        if (!validatedObj.reject) {
                            if (diffPath && !SWAC.DPC.Node._equals(validatedObj.value, value)) {
                                diffPath = '';
                            }
                            oldValue = this._value;
                            this._value = validatedObj.value;
                            this._fireOnValueChanged(this._value, oldValue, diffPath);
                            evtParam = { value: (publicNode && publicNode.addDpcValues) ? validatedObj.value : null };
                            if ((publicNode && publicNode.addDpcValues) && diffPath) {
                                evtParam.diffPath = diffPath;
                            }
                            if (publicNode && publicNode.transactionState !== 'run') {
                                evtParam.goFromContainer = true;
                                evtParam.flags = this._flags;
                                evtParam.type = this._type;
                            }
                            this._forward(this._key, 'set', evtParam);
                            res.fulfill({ modified: !SWAC.DPC.Node._equals(this._value, value), data: (typeof this._value === 'object' ? JSON.parse(JSON.stringify(this._value)) : this._value) });
                        }
                        else {
                            res.reject(new SWAC.Reason(17000));
                        }
                    }
                }
                else {
                    res.reject(new SWAC.Reason(17001));
                }
                return res.promise;
            };
            /**
            * Try to set a data node value
            *
            * @method beginSet
            * @param {String} uuid User ID
            * @param {Object} value dpc value
            * @return {Object} promise object
            */
            this.beginSet = this._beginSet;
            this._gettype = () => {
                return this._type;
            };
            this._getPermissions = () => {
                var flags = this._flags;
                if ((flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                    flags = flags ^ SWAC.DPC._internal.Flags.Stub;
                }
                if ((flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                    flags = flags ^ SWAC.DPC._internal.Flags.Proxy;
                }
                return flags;
            };
            /**
             * Gets type of data value into data node
             *
             * @method type
             * @return {String} Return type of object value present in data node
             */
            this.type = this._gettype;
            /**
            * Gets permissions flags of data value into data node
            *
            * @method flags
            * @return {Number} Return permissions flags value present in data node
            */
            this.flags = this._getPermissions;
            this._dirty = (mark) => {
                if (mark !== undefined) {
                    this._dirtyflag = true;
                }
                return this._dirtyflag;
            };
            this._fireOnRemoved = () => {
                this._onRemoved.notify({ key: this._key, relativeKey: this._key });
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnRemoved']) {
                    this._parent._internal.fireOnRemoved(this._key);
                }
            };
            /**
             * isData method
             *
             * @method isData
             * @return {Boolean} True if dpc is data, false otherwise
             */
            this.isData = this._isData;
            this._mergeCheck = () => {
                let retval = {
                    passed: true,
                    exception: null,
                    reason: null
                }, isSupported = true, bootObj = null, version = null;
                bootObj = SWAC._internal.Utils.getBootObj();
                if (bootObj) {
                    version = bootObj._internal.containerInfo.containerVersion;
                }
                else {
                    version = this._getPublicNode().componentVersion;
                }
                isSupported = (SWAC._internal.Utils.checkVersion(version, '1.6.2') >= 0) ? true : false;
                if (!isSupported) {
                    retval.passed = false;
                    retval.exception = new SWAC.InvalidOperationException(3014);
                    retval.reason = new SWAC.Reason(17018);
                    return retval;
                }
                return retval;
            };
            this._componentSet = (uuid, value, path) => {
                var oldValue, evtParam = null, publicNode = this._getPublicNode(), validatedObj = {
                    key: this._key,
                    relativeKey: this._key,
                    value: (typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value),
                    currentValue: this._value,
                    reject: false
                }, retval = {
                    passed: true,
                    exception: null
                };
                if (!this._mine(uuid) && ((this._getflags() & SWAC.DPC.Permissions.Write) !== SWAC.DPC.Permissions.Write)) {
                    retval.passed = false;
                    retval.exception = new SWAC.AccessViolationException(2001);
                    return retval;
                }
                if (path) {
                    validatedObj.path = path;
                }
                this._fireOnBeforeValueChanged(validatedObj);
                if (!validatedObj.reject) {
                    evtParam = { value: (publicNode && publicNode.addDpcValues) ? validatedObj.value : null, goFromContainer: true };
                    evtParam.flags = this._flags;
                    evtParam.type = this._type;
                    if ((publicNode && publicNode.addDpcValues) && SWAC.DPC.Node._equals(validatedObj.value, value)) {
                        evtParam.diffPath = path;
                    }
                    else {
                        path = '';
                    }
                    this._forward(this._key, 'set', evtParam);
                    oldValue = this._value;
                    this._value = validatedObj.value;
                    this._fireOnValueChanged(this._value, oldValue, path);
                    retval.value = this._value;
                }
                else {
                    retval.passed = false;
                    retval.exception = new SWAC.InvalidArgumentException(3015);
                }
                return retval;
            };
            this._recursiveMerge = (sourceValue, newValue, path, options, pathCheck, deep, modPath) => {
                var concatIndex = 0;
                if (path.length > 0) {
                    if (!sourceValue.hasOwnProperty(path[0])) {
                        pathCheck.pathError = true;
                        pathCheck.pathInfo = path[0];
                        return null;
                    }
                    sourceValue[path[0]] = this._recursiveMerge(sourceValue[path[0]], newValue, path.slice(1), options, pathCheck, 1, modPath);
                    return sourceValue;
                }
                if (Array.isArray(sourceValue)) {
                    if (options.appendArray && options.mergeObject) {
                        if (Array.isArray(newValue)) {
                            for (concatIndex = 0; concatIndex < newValue.length; concatIndex++) {
                                pathCheck.changes.push(modPath + '[' + (sourceValue.length + concatIndex) + ']'); //add path to changes
                            }
                            return sourceValue.concat(newValue);
                        }
                    }
                }
                else if (Object.prototype.toString.call(sourceValue) === '[object Object]') {
                    if (!options.replaceObject && Object.prototype.toString.call(newValue) === '[object Object]') {
                        var newProp = Object.getOwnPropertyNames(newValue);
                        for (var i = 0; i < newProp.length; i++) {
                            sourceValue[newProp[i]] = this._recursiveMerge(sourceValue[newProp[i]], newValue[newProp[i]], [], options, pathCheck, deep + 1, modPath.length > 0 ? modPath + '.' + newProp[i] : newProp[i]);
                        }
                        return sourceValue;
                    }
                }
                if (modPath) {
                    pathCheck.changes.push(modPath);
                }
                return newValue;
            };
            this._manageOptions = (opts) => {
                var defaultOptions = { appendArray: true, mergeObject: true };
                var retVal = { error: false, options: defaultOptions };
                if (opts && opts.hasOwnProperty('replaceArray') && opts.hasOwnProperty('appendArray')) {
                    if (opts.replaceArray === opts.appendArray) {
                        retVal.error = true;
                        return retVal;
                    }
                }
                if (opts && opts.hasOwnProperty('replaceObject') && opts.hasOwnProperty('mergeObject')) {
                    if (opts.replaceObject === opts.mergeObject) {
                        retVal.error = true;
                        return retVal;
                    }
                }
                if (typeof opts === 'object') {
                    for (var prop in opts) {
                        if (opts.hasOwnProperty(prop)) {
                            if ((prop === 'replaceArray') && (opts[prop])) {
                                delete defaultOptions['appendArray'];
                            }
                            if ((prop === 'replaceObject') && (opts[prop])) {
                                delete defaultOptions['mergeObject'];
                            }
                            defaultOptions[prop] = opts[prop];
                        }
                    }
                }
                return retVal;
            };
            this._internalMerge = (startVal, newValue, propertyPath, options) => {
                var path = this.matchPropIndex(propertyPath), optionsObj = this._manageOptions(options), initialValue = typeof startVal === 'object' ? JSON.parse(JSON.stringify(startVal)) : startVal;
                if (optionsObj.error) {
                    return {
                        error: true,
                        exception: new SWAC.InvalidArgumentException(3012),
                        reason: new SWAC.Reason(17016)
                    };
                }
                if (path.error) {
                    return {
                        error: true,
                        exception: new SWAC.InvalidArgumentException(3017, path.errorValue),
                        reason: new SWAC.Reason(17019, path.errorValue)
                    };
                }
                path = path.value;
                if (path === null && optionsObj.options.replaceObject) {
                    return {
                        error: false,
                        value: newValue,
                        changes: []
                    };
                }
                var status = { pathError: false, pathInfo: null, path: (propertyPath ? propertyPath : ''), changes: [] };
                var outValue = this._recursiveMerge(initialValue, newValue, path || [], optionsObj.options, status, 0, (propertyPath ? propertyPath.trim() : ''));
                if (status.pathError) {
                    return {
                        error: true,
                        exception: new SWAC.InvalidArgumentException(3017, status.pathInfo),
                        reason: new SWAC.Reason(17019, status.pathInfo)
                    };
                }
                else {
                    return {
                        error: false,
                        value: outValue,
                        changes: status.changes
                    };
                }
            };
            this._merge = (uuid, value, path, mergeOptions, ...rest) => {
                var skipPath = rest[0], mergedValue = null, retval = null, diffPath = null;
                if (!(retval = this._mergeCheck()).passed) {
                    throw retval.exception;
                }
                retval = this._internalMerge(this._value, value, path, mergeOptions);
                if (retval.error) {
                    throw retval.exception;
                }
                mergedValue = retval.value;
                if (!skipPath) {
                    diffPath = retval.changes;
                }
                retval = this._componentSet(uuid, mergedValue, (diffPath && diffPath.length > 0 ? diffPath : undefined));
                if (!retval.passed) {
                    throw retval.exception;
                }
                return (typeof retval.value === 'object' ? JSON.parse(JSON.stringify(retval.value)) : retval.value);
            };
            this._beginMerge = (uuid, value, path, ignoreTransaction, mergeOptions) => {
                var res = new SWAC.Defer(), locPromise = null, mergedValue = null, retval = null, diffPath = null, publicNode = this._getPublicNode();
                if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                    if (!(retval = this._mergeCheck()).passed) {
                        res.reject(retval.reason);
                        return res.promise;
                    }
                    if (this._isProxy) {
                        // Container side
                        if (publicNode && publicNode.transactionState === 'start' && !ignoreTransaction) {
                            var p = this._get(uuid);
                            return p.then((v) => {
                                retval = this._internalMerge(v, value, path, mergeOptions);
                                if (retval.error) {
                                    res.reject(retval.reason);
                                    return res.promise;
                                }
                                mergedValue = retval.value;
                                diffPath = retval.changes;
                                this._forward(this._key, 'addQueue', { value: mergedValue, path: ((diffPath && diffPath.length > 0) ? diffPath : undefined), flags: this._flags, type: this._type, promise: res });
                                return res.promise;
                            }, function (reason) {
                                throw reason;
                            });
                        }
                        else {
                            locPromise = this._forward(this._key, 'beginMerge', { value: value, path: path, mergeOptions: mergeOptions });
                            return locPromise.then(function (data) {
                                if (!data.hasOwnProperty('data')) {
                                    data['data'] = undefined;
                                }
                                return data;
                            }, function (reason) {
                                throw reason;
                            });
                        }
                    }
                    else {
                        // Component side
                        retval = this._internalMerge(this._value, value, path, mergeOptions);
                        if (retval.error) {
                            res.reject(retval.reason);
                            return res.promise;
                        }
                        mergedValue = retval.value;
                        diffPath = retval.changes;
                        if (publicNode && publicNode.transactionState === 'start' && !ignoreTransaction) {
                            this._forward(this._key, 'addQueue', { value: mergedValue, path: ((diffPath && diffPath.length > 0) ? diffPath : undefined), flags: this._flags, type: this._type, promise: res });
                            return res.promise;
                        }
                        else {
                            return this._beginSet(uuid, mergedValue, ignoreTransaction, ((diffPath && diffPath.length > 0) ? diffPath : undefined)).then(function (data) {
                                return data;
                            }, function (reas) {
                                throw reas;
                            });
                        }
                    }
                }
                else {
                    res.reject(new SWAC.Reason(17001));
                }
                return res.promise;
            };
            /**
            * Try to merge a data node value
            *
            * @method beginMerge
            * @param {String} uuid User ID
            * @param {Object} value dpc value to merge
            * @param {String} value dpc value to merge
            * @return {Object} promise object
            */
            this.beginMerge = this._beginMerge;
            /**
           * merge method
           *
           * @method merge
           * @return {Object} merge result object
           */
            this.merge = this._merge;
            this._internal = {
                fireOnRemoved: this._fireOnRemoved,
                fireOnBeforeValueChanged: this._fireOnBeforeValueChanged,
                dirty: this._dirty,
                mine: this._mine
            };
            /**
            * Return public/private accessor of data node
            *
            * @method access
            * @param {String} uuid ID of user who get accessor. If user ID is owner user ID, private accessor is returned with all permissions,
            * otherwise public accessor is returned with read and write permissions conditioned by the flags
            * @return {Object} Return accessor object of dataNode
            */
            this.access = (uuid) => {
                var _isDirty = () => {
                    if (this._dirty()) {
                        throw new SWAC.Exception(1002);
                    }
                }, accessor = {
                    type: () => {
                        _isDirty();
                        return this._gettype();
                    },
                    flags: () => {
                        _isDirty();
                        return this._getPermissions();
                    },
                    isData: () => {
                        return this._isData();
                    },
                    onRemoved: this._onRemoved.event
                };
                // Requires permission: read
                if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Read) === SWAC.DPC.Permissions.Read)) {
                    var getter = () => {
                        _isDirty();
                        return this._get(uuid);
                    };
                    if (this._isProxy && this._mustForward(uuid)) {
                        accessor["beginGet"] = getter;
                    }
                    else {
                        accessor["get"] = getter;
                        accessor["onBeforeValueChanged"] = this._onBeforeValueChanged.event;
                    }
                    /**
                    * Fired when value of data node is changed
                    *
                    * @event onValueChanged
                    * @param {Object} data Object with 'key', 'value' and 'oldValue' properties related to the modified data node
                    */
                    accessor["onValueChanged"] = this._onValueChanged.event;
                }
                // Requires permission: write
                if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                    accessor["set"] = (value, ...rest) => {
                        _isDirty();
                        this._set(uuid, value, rest[0]);
                    };
                    accessor["beginSet"] = (value, ignoreTransaction, ...rest) => {
                        let path = rest[0];
                        if (this._dirty()) {
                            var res = new SWAC.Defer();
                            res.reject(new SWAC.Reason(17002));
                            return res.promise;
                        }
                        else {
                            return this._beginSet(uuid, value, ignoreTransaction, path);
                        }
                    };
                    accessor["beginMerge"] = (value, path, ignoreTransaction, mergeOptions) => {
                        if (this._dirty()) {
                            var res = new SWAC.Defer();
                            res.reject(new SWAC.Reason(17002));
                            return res.promise;
                        }
                        else {
                            return this._beginMerge(uuid, value, path, ignoreTransaction, mergeOptions);
                        }
                    };
                    if (!this._isProxy) {
                        accessor["merge"] = (value, path, mergeOptions, ...rest) => {
                            _isDirty();
                            return this._merge(uuid, value, path, mergeOptions, rest[0]);
                        };
                    }
                }
                return accessor;
            };
            this._uuid = uuid;
            this._checkKey(key, false, false, false);
            this._flags = this._normalizeFlags(flags);
            this._dirtyflag = false;
            this._key = key;
            this._value = value;
            this._type = type;
            this._isProxy = ((this._flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy);
            this._isStub = ((this._flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub);
            if (parent instanceof SWAC.DPC.Node) {
                if ((parent._internal.mine(uuid))) {
                    this._parent = parent;
                    parent.add(uuid, key, flags, this, value);
                }
                else {
                    throw new SWAC.AccessViolationException(2001);
                }
            }
            else {
                this._parent = undefined;
            }
        }
        _checkKey(key, nullable, multipleKey, emptyStringKey) {
            if ((nullable === false) && ((key === null) || (key === undefined))) {
                throw new SWAC.InvalidArgumentException(3002);
            }
            if ((key !== null) && (key !== undefined)) {
                if (typeof (key) !== 'string') {
                    throw new SWAC.InvalidArgumentException(3003);
                }
                if ((multipleKey === false) && (key.indexOf('.') !== -1)) {
                    throw new SWAC.InvalidArgumentException(3004);
                }
                if ((emptyStringKey === false) && (key.trim() === '')) {
                    throw new SWAC.InvalidArgumentException(3006);
                }
            }
            if (key && !key.match('^[a-zA-Z0-9_]*$')) {
                throw new SWAC.InvalidArgumentException(3010);
            }
        }
        _normalizeFlags(flags) {
            var res = SWAC.DPC._internal.Flags.None;
            if ((typeof (flags) === 'string') ||
                (typeof (flags) === 'boolean') ||
                (typeof (flags) === 'function') ||
                ((typeof (flags) === 'object') && (flags !== null))) {
                throw new SWAC.InvalidArgumentException(3007);
            }
            if ((flags === null) || (flags === undefined)) {
                return (SWAC.DPC.Permissions.Read | SWAC.DPC.Permissions.Write);
            }
            if (flags < 0) {
                throw new SWAC.InvalidArgumentException(3007);
            }
            if ((flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                res |= SWAC.DPC._internal.Flags.Stub;
            }
            if ((flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                res |= SWAC.DPC._internal.Flags.Proxy;
            }
            if ((flags & SWAC.DPC.Permissions.Read) === SWAC.DPC.Permissions.Read) {
                res |= SWAC.DPC.Permissions.Read;
            }
            if ((flags & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write) {
                res |= SWAC.DPC.Permissions.Write;
            }
            if (((res & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) && ((res & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy)) {
                throw new SWAC.InvalidArgumentException(3001);
            }
            return res;
        }
        _isData() {
            return true;
        }
    };
}

function SWAC_dpcNodeFactory(SWAC) {
    return class SWAC_DPC_Node {
        constructor(parent, uuid, flags, key) {
            this._dirtyflag = false;
            this._children = {}; // contained namespace and data nodes
            this._dirty = (mark) => {
                if (mark !== undefined) {
                    this._dirtyflag = true;
                }
                return this._dirtyflag;
            };
            this._mine = (uuid) => {
                if (this._uuid === uuid) {
                    return true;
                }
                return false;
            };
            this._canAdd = (uuid) => {
                return (this._mine(uuid));
            };
            this._canRemove = this._canAdd;
            this._mustForward = (uuid) => {
                // Created by current accessor and on proxy side
                return (!this._mine(uuid) && (this._isProxy || this._isStub));
            };
            this._list = () => {
                return Object.getOwnPropertyNames(this._children).sort();
            };
            /**
           * Gets names list of children node
           *
           * @method list
           * @return {Array} Returns array of names of children nodes alphabetically sorted
           */
            this.list = this._list;
            this._open = (key) => {
                var namespaces, current, i = 1;
                // Currently no permissions required for opening, thus no up-front check
                this._checkKey(key, false, true, false);
                // No key returns the node itself
                if ((key === '') || (key === null)) {
                    return this;
                }
                // Dots within the key specify nested namespaces
                if (key.indexOf('.') > -1) {
                    namespaces = key.split('.');
                    current = this.open(namespaces[0]);
                    if (current === undefined) {
                        return undefined;
                    }
                    for (i = 1; i < namespaces.length; i++) {
                        if (current instanceof SWAC.DPC.Node) {
                            current = current.open(namespaces[i]);
                        }
                        else {
                            return undefined;
                        }
                    }
                    return current;
                }
                // Request for a single node
                if (this._children[key] !== undefined && (this._children[key] instanceof SWAC.DPC.Node || this._children[key] instanceof SWAC.DPC.Data)) {
                    return this._children[key];
                }
                return undefined;
            };
            /**
            * Opens a node
            *
            * @method open
            * @param {String} key Node key
            * @return {Object} Returns the node
            */
            this.open = this._open;
            this._getflags = () => {
                return this._flags;
            };
            this._get = (uuid, key) => {
                var namespaces, current, i = 1;
                var p = new SWAC.Defer();
                // No key, no data
                this._checkKey(key, false, true, true);
                if ((this._mine(uuid)) || ((this._getflags() & SWAC.DPC.Permissions.Read) === SWAC.DPC.Permissions.Read)) {
                    if ((key === '') || (key === null)) {
                        if (this._isProxy) {
                            p.reject(new SWAC.Reason(17006));
                            return p.promise;
                        }
                        else {
                            return undefined;
                        }
                    }
                    // Dots within the key specify nested namespaces
                    if (key.indexOf('.') > -1) {
                        namespaces = key.split('.');
                        current = this.open(namespaces[0]);
                        if (current === undefined) {
                            if (this._isProxy) {
                                p.reject(new SWAC.Reason(17006));
                                return p.promise;
                            }
                            else {
                                return undefined;
                            }
                        }
                        if ((current instanceof SWAC.DPC.Data) && (namespaces.length > 1)) {
                            if (this._isProxy && this._mustForward(uuid)) {
                                p.reject(new SWAC.Reason(17006));
                                return p.promise;
                            }
                            else {
                                return undefined;
                            }
                        }
                        for (i = 1; i < namespaces.length - 1; i++) {
                            if (current !== undefined) {
                                current = current.open(namespaces[i]);
                            }
                            else {
                                if (this._isProxy && this._mustForward(uuid)) {
                                    p.reject(new SWAC.Reason(17006));
                                    return p.promise;
                                }
                                else {
                                    return undefined;
                                }
                            }
                        }
                        if (current === undefined) {
                            if (this._isProxy) {
                                p.reject(new SWAC.Reason(17006));
                                return p.promise;
                            }
                            else {
                                return undefined;
                            }
                        }
                        return current.get(uuid, namespaces[namespaces.length - 1]);
                    }
                    // Request for a single node
                    if (this._children[key] !== undefined && // has child-node
                        this._children[key] instanceof SWAC.DPC.Data && // is data-node
                        this._children[key]['get']) { // can be read
                        return this._children[key].get(uuid);
                    }
                    else if (this._children[key] !== undefined) {
                        throw new SWAC.Exception(1003);
                    }
                    throw new SWAC.Exception(1004);
                }
                else {
                    throw new SWAC.AccessViolationException(2001);
                }
            };
            /**
           * Gets node
           *
           * @method get
           * @param  {String} uuid User ID
           * @param  {String} key Key Node
           * @return {Object} Returns object value present in data node
           */
            this.get = this._get;
            this._beautifyFlags = (flags) => {
                flags = (flags === undefined || flags === null) ? this._flags : flags; // Inherit from this node if not set explicitely
                if ((this._flags === SWAC.DPC._internal.Flags.Stub) && (flags !== this._flags)) {
                    throw new SWAC.InvalidArgumentException(3009);
                }
                // ensure that new flags do not change proxy/stub affiliation
                if ((this._flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                    if ((flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                        flags = flags ^ SWAC.DPC._internal.Flags.Proxy;
                    }
                    flags = flags | SWAC.DPC._internal.Flags.Stub;
                }
                else if ((this._flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                    if ((flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                        flags = flags ^ SWAC.DPC._internal.Flags.Stub;
                    }
                    flags = flags | SWAC.DPC._internal.Flags.Proxy;
                }
                return flags;
            };
            this.nestedKey = (key) => {
                var nKey = key;
                if (this._key && this._parent) {
                    nKey = this._key + '.' + nKey;
                }
                return nKey;
            };
            this._forward = (key, action, content) => {
                var nKey = this.nestedKey(key);
                if (this._forwarder && typeof (this._forwarder) === 'function') { // Root node
                    return this._forwarder(nKey, action, content);
                }
                else if (this._parent && this._parent['_internal'] && this._parent['_internal']['forward']) {
                    return this._parent._internal.forward(nKey, action, content);
                }
            };
            this._getPublicNode = () => {
                var res = null;
                if (this._key === 'public') {
                    return this;
                }
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['getPublicNode']) {
                    res = this._parent._internal.getPublicNode();
                }
                else {
                    res = this._children['public'];
                }
                return res;
            };
            this._set = (uuid, key, value, type, flags, ...rest) => {
                var namespaces, diffPath = rest[0], current = this, i = 0;
                this._checkKey(key, false, true, false);
                if ((this._mine(uuid)) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                    flags = this._beautifyFlags(flags);
                    // Dots within the key specify nested namespaces
                    if (key.indexOf('.') > -1) {
                        namespaces = key.split('.');
                        for (i = 0; i < namespaces.length - 1; i++) {
                            if (current instanceof SWAC.DPC.Node) {
                                if (current.list().indexOf(namespaces[i]) >= 0) {
                                    current = current.open(namespaces[i]);
                                }
                                else {
                                    if (!this._mine(uuid)) {
                                        throw new SWAC.Exception(2001);
                                    }
                                    else {
                                        current = current.add(uuid, namespaces[i], flags);
                                    }
                                }
                            }
                            else {
                                throw new SWAC.Exception(1010);
                            }
                        }
                        if (current instanceof SWAC.DPC.Node) {
                            return current.set(uuid, namespaces[namespaces.length - 1], value, type, flags, diffPath);
                        }
                        else {
                            throw new SWAC.Exception(1010);
                        }
                    }
                    // Request for a single node
                    if (this._children[key] === undefined) {
                        if (!this._mine(uuid)) {
                            throw new SWAC.Exception(2001);
                        }
                        else {
                            // Fire to component (if not initiated by base-library itself)
                            this._children[key] = new SWAC.DPC.Data(this, this._uuid, flags, key, value, type); // Create with original owner UUID
                            this._children[key].set(uuid, value, diffPath);
                        }
                    }
                    else {
                        // Firing to component (if not initiated by base-library itself) is handled in data-node's set
                        if (this._children[key] instanceof SWAC.DPC.Data) {
                            this._children[key].set(uuid, value, diffPath);
                        }
                        else {
                            throw new SWAC.Exception(1006);
                        }
                    }
                    return this._children[key];
                }
                else {
                    throw new SWAC.AccessViolationException(2001);
                }
            };
            /**
           * Sets node content
           *
           * @method set
           * @param {String} uuid User ID
           * @param {String} key Node key
           * @param {Object} value Node Content
           * @param {String} type Node type
           * @param {Number} flags Node Flags
           * @return {Object} Returns modified node
           */
            this.set = this._set;
            this._beginSet = (uuid, key, value, type, flags, ignoreTransaction) => {
                var res = new SWAC.Defer(), publicNode = this._getPublicNode();
                try {
                    var namespaces, current = this, i = 0, p = null, _beginSetSuccCallback = null;
                    this._checkKey(key, false, true, false);
                    if ((this._mine(uuid)) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                        flags = this._beautifyFlags(flags);
                        // Dots within the key specify nested namespaces
                        if (key.indexOf('.') > -1) {
                            namespaces = key.split('.');
                            for (i = 0; i < namespaces.length - 1; i++) {
                                if (current instanceof SWAC.DPC.Node) {
                                    if (current.list().indexOf(namespaces[i]) >= 0) {
                                        current = current.open(namespaces[i]);
                                    }
                                    else {
                                        if (!this._mine(uuid)) {
                                            res.reject(new SWAC.Reason(17001));
                                            return res.promise;
                                        }
                                        else {
                                            if (publicNode && publicNode.transactionState === 'start' && !ignoreTransaction) {
                                                this._forward(key, 'addQueue', { value: value, type: type, flags: flags, promise: res });
                                                return res.promise;
                                            }
                                            else {
                                                current = current.add(uuid, namespaces[i], flags);
                                            }
                                        }
                                    }
                                }
                                else {
                                    res.reject(new SWAC.Reason(17003));
                                    return res.promise;
                                }
                            }
                            if (current instanceof SWAC.DPC.Node) {
                                p = current.beginSet(uuid, namespaces[namespaces.length - 1], value, type, flags, ignoreTransaction);
                                return p;
                            }
                            else {
                                res.reject(new SWAC.Reason(17003));
                                return res.promise;
                            }
                        }
                        _beginSetSuccCallback = (value, newValue) => {
                            var retVal = null, objRet = null;
                            if (newValue.promise) {
                                // Transaction is in progress
                                return newValue;
                            }
                            if (!this._isProxy) {
                                // Component side
                                if (newValue && (typeof newValue === 'object') && (typeof newValue.modified === 'boolean')) {
                                    retVal = newValue;
                                }
                                else {
                                    objRet = { modified: false };
                                    if (!SWAC_DPC_Node._equals(newValue, value)) {
                                        objRet.modified = true;
                                        objRet['data'] = newValue;
                                    }
                                    retVal = objRet;
                                }
                            }
                            else {
                                // Container side
                                if (!newValue.modified) {
                                    newValue['data'] = value;
                                }
                                retVal = newValue;
                            }
                            return retVal;
                        };
                        // Request for a single node
                        if (this._children[key] === undefined) {
                            // Fire to component (if not initiated by base-library itself)
                            if (!this._mine(uuid)) {
                                res.reject(new SWAC.Reason(17001));
                                return res.promise;
                            }
                            else {
                                if (publicNode && publicNode.transactionState === 'start' && !ignoreTransaction) {
                                    this._forward(key, 'addQueue', { value: value, type: type, flags: flags, promise: res });
                                    return res.promise;
                                }
                                if (this._isProxy) {
                                    return this._forward(key, 'beginset', { value: value, type: type, flags: flags });
                                }
                                else {
                                    this._children[key] = new SWAC.DPC.Data(this, this._uuid, flags, key, undefined, type); // Create with original owner UUID
                                    this._children[key].beginSet(uuid, value, ignoreTransaction).then(function (newValue) {
                                        res.fulfill(_beginSetSuccCallback(value, newValue));
                                    }, function (reason) {
                                        res.reject(new SWAC.Reason(reason.reasonCode));
                                    });
                                    return res.promise;
                                }
                            }
                        }
                        else {
                            // Firing to component (if not initiated by base-library itself) is handled in data-node's set
                            if (this._children[key] instanceof SWAC.DPC.Data) {
                                this._children[key].beginSet(uuid, value, ignoreTransaction).then(function (newValue) {
                                    res.fulfill(_beginSetSuccCallback(value, newValue));
                                }, function (reason) {
                                    res.reject(new SWAC.Reason(reason.reasonCode));
                                });
                                return res.promise;
                            }
                            else {
                                res.reject(new SWAC.Reason(17004));
                            }
                        }
                    }
                    else {
                        res.reject(new SWAC.Reason(17001));
                    }
                }
                catch (e) {
                    res.reject(new SWAC.Reason(30000, e.message));
                }
                return res.promise;
            };
            this._beginMerge = (uuid, key, value, path, ignoreTransaction, mergeOptions) => {
                var res = new SWAC.Defer();
                try {
                    if (!this.open(key)) {
                        res.reject(new SWAC.Reason(17006));
                        return res.promise;
                    }
                }
                catch (e) {
                    res.reject(new SWAC.Reason(17017));
                    return res.promise;
                }
                return this.open(key).beginMerge(uuid, value, path, ignoreTransaction, mergeOptions);
            };
            this._merge = (uuid, key, value, path, mergeOptions) => {
                var node = this.open(key);
                if (node) {
                    return node.merge(uuid, value, path, mergeOptions);
                }
                else {
                    throw new SWAC.Exception(1003);
                }
            };
            this._fireOnAdded = (key, node, value, flags, relativeKey) => {
                var nKey = this.nestedKey(key);
                if (!relativeKey) {
                    relativeKey = key;
                }
                if (((nKey.indexOf('public.') !== -1) || (nKey.indexOf('private.') !== -1))) {
                    nKey = nKey.substr(nKey.indexOf('.') + 1);
                }
                this._onAdded.notify(node === 'node' ? { key: nKey, relativeKey: relativeKey, node: node, flags: flags } : { key: nKey, relativeKey: relativeKey, node: node, value: value, flags: flags });
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnAdded']) {
                    this._parent._internal.fireOnAdded(nKey, node, value, flags, relativeKey);
                }
            };
            this._add = (uuid, key, flags, childNode, value) => {
                var namespaces, current, i = 1;
                this._checkKey(key, false, true, false);
                // Up-front permission check
                if (!this._canAdd(uuid)) {
                    throw new SWAC.AccessViolationException(2001);
                }
                flags = this._beautifyFlags(flags);
                // Dots within the key specify nested namespaces
                if (key.indexOf('.') > -1) {
                    namespaces = key.split('.');
                    current = this.add(uuid, namespaces[0], flags);
                    for (i = 1; i < namespaces.length; i++) {
                        current = current.add(uuid, namespaces[i], flags);
                    }
                    return current;
                }
                // Add a single node
                if (this._children[key] === undefined) {
                    if ((childNode === null) || (childNode === undefined)) {
                        // Fire to component (if not initiated by base-library itself)
                        if (this._mustForward(uuid) || !this._isProxy) {
                            this._forward(key, 'add', { flags: flags });
                        }
                        this._children[key] = new SWAC.DPC.Node(this, this._uuid, flags, key);
                    }
                    else {
                        this._children[key] = childNode; // Create with original owner UUID
                        if (childNode instanceof SWAC.DPC.Node) {
                            this._fireOnAdded(key, 'node', null, flags);
                        }
                        else {
                            this._fireOnAdded(key, 'data', value, flags);
                        }
                    }
                }
                return this._children[key];
            };
            /**
             * Adds a node
             *
             * @method add
             * @param {String} uuid User ID
             * @param {String} key Node key
             * @param {Number} flags Node Flags
             * @param {Object} childNode Istance of node to add. If null, node is created
             * @param {Object} Value of node to add
             * @return {Object} Returns added node
             */
            this.add = this._add;
            this._remove = (uuid, key) => {
                var namespaces, current, i = 1, node, children, it;
                this._checkKey(key, false, true, false);
                // Up-front permission check
                if (!this._canRemove(uuid)) {
                    throw new SWAC.AccessViolationException(2001);
                }
                // Dots within the key specify nested namespaces
                if (key.indexOf('.') > -1) {
                    namespaces = key.split('.');
                    current = this.open(namespaces[0]);
                    for (i = 1; i < namespaces.length - 1; i++) {
                        if (current !== undefined) {
                            current = current.open(namespaces[i]);
                        }
                        else {
                            return false;
                        }
                    }
                    if (current === undefined) {
                        return false;
                    }
                    return current.remove(uuid, namespaces[namespaces.length - 1]);
                }
                // Remove a dedicated node
                if (this._children[key] !== undefined) {
                    // Deep remove, iterate through all children and children's children
                    if (this._children[key] instanceof SWAC.DPC.Node) {
                        children = this._children[key].list();
                        for (it = children.length - 1; it > -1; it--) {
                            this._children[key].remove(uuid, children[it]);
                        }
                    }
                    node = this._children[key];
                    node._internal.dirty(true);
                    // Fire to component (if not initiated by base-library itself)
                    if (this._mustForward(uuid) || !this._isProxy) {
                        this._forward(key, 'remove', {});
                    }
                    this._children[key] = null;
                    delete this._children[key];
                    node._internal.fireOnRemoved();
                    return true;
                }
                return false;
            };
            /**
             * Removes a node
             *
             * @method remove
             * @param {String} uuid User ID
             * @param {String} key Node key
             * @return {Boolean} Returns true if node is successfully removed, false otherwise
             */
            this.remove = this._remove;
            /**
           * Gets permissions flags of data value into data node
           *
           * @method flags
           * @return {Number} Return permissions flags value present in data node
           */
            this.flags = () => {
                var flags = this._flags;
                if ((flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                    flags = flags ^ SWAC.DPC._internal.Flags.Stub;
                }
                if ((flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                    flags = flags ^ SWAC.DPC._internal.Flags.Proxy;
                }
                return flags;
            };
            this._fireOnValueChanged = (key, value, oldValue, relativeKey, path) => {
                var nKey = this.nestedKey(key), retParamObj, publicNode;
                if (!relativeKey) {
                    relativeKey = key;
                }
                if (((nKey.indexOf('public.') !== -1) || (nKey.indexOf('private.') !== -1))) {
                    nKey = nKey.substr(nKey.indexOf('.') + 1);
                }
                retParamObj = { key: nKey, relativeKey: relativeKey, value: value, oldValue: oldValue };
                if (path) {
                    retParamObj.path = path;
                }
                publicNode = this._getPublicNode();
                if (publicNode) {
                    if (publicNode.transactionId && (publicNode.transactionState === 'run')) {
                        retParamObj.transactionId = publicNode.transactionId;
                    }
                }
                this._onValueChanged.notify(retParamObj);
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnValueChanged']) {
                    this._parent._internal.fireOnValueChanged(nKey, value, oldValue, relativeKey, path);
                }
            };
            this._fireOnRemoved = (key, relativeKey) => {
                var nKey = key ? this.nestedKey(key) : this._key;
                if (!relativeKey) {
                    relativeKey = key;
                }
                if (((nKey.indexOf('public.') !== -1) || (nKey.indexOf('private.') !== -1))) {
                    nKey = nKey.substr(nKey.indexOf('.') + 1);
                }
                this._onRemoved.notify({ key: nKey, relativeKey: relativeKey });
                if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnRemoved']) {
                    this._parent._internal.fireOnRemoved(nKey, relativeKey);
                }
            };
            this._fireOnBeforeValueChanged = (validateObj) => {
                var currentValue = validateObj.currentValue, currentKey = this.nestedKey(validateObj.key), value = validateObj.value;
                this._onBeforeValueChanged.notify(validateObj);
                if ((validateObj.reject === null) || (validateObj.reject === undefined)) {
                    validateObj.reject = false;
                }
                if ((validateObj.value === null) || (validateObj.value === undefined)) {
                    validateObj.value = value;
                }
                if (!validateObj.reject) {
                    if (this._parent && this._parent['_internal'] && this._parent['_internal']['fireOnBeforeValueChanged']) {
                        validateObj.currentValue = currentValue;
                        validateObj.key = currentKey;
                        this._parent._internal.fireOnBeforeValueChanged(validateObj);
                    }
                }
            };
            /**
            * isData method
            *
            * @method isData
            * @return {Boolean} True if dpc is data, false otherwise
            */
            this.isData = this._isData;
            /**
             * Try to set a structural node value
             *
             * @method beginSet
             * @param {String} uuid User ID
             * @param {String} key dpc key
             * @param {Object} value dpc value
             * @param {String} type dpc node type
             * @param {Number} flags dpc flags
             * @return {Object} promise object
             */
            this.beginSet = this._beginSet;
            /**
            * Try to merge a data node value
            *
            * @method beginMerge
            * @param {String} uuid User ID
            * @param {String} key key of the node
            * @param {Object} value dpc value to merge
            * @param {string} path path of the merged object
            * @return {Object} promise object
            */
            this.beginMerge = this._beginMerge;
            /**
             * merge method
             *
             * @method merge
             * @param {String} uuid User ID
             * @param {String} key key of the node
             * @param {Object} value dpc value to merge
             * @param {string} path path of the merged object
             * @return {Object} merge result object
             */
            this.merge = this._merge;
            this._getPermissions = () => {
                var flags = this._flags;
                if ((flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                    flags = flags ^ SWAC.DPC._internal.Flags.Stub;
                }
                if ((flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                    flags = flags ^ SWAC.DPC._internal.Flags.Proxy;
                }
                return flags;
            };
            /**
               * Returns public/private accessor of data node
               *
               * @method access
               * @param {String} uuid ID of user who get accessor. If user ID is owner user ID, private accessor is returned with all permissions,
               * otherwise public accessor is returned with read and write permissions conditioned by the flags
               * @return {Object} Returns accessor object of node
               */
            this.access = (uuid) => {
                var _isDirty = () => {
                    if (this._dirty()) {
                        throw new SWAC.Exception(1002);
                    }
                }, accessor = {
                    list: () => {
                        _isDirty();
                        return this._list();
                    },
                    open: (key) => {
                        var r;
                        _isDirty();
                        r = this._open(key);
                        return ((r instanceof SWAC.DPC.Node || r instanceof SWAC.DPC.Data) ? r.access(uuid) : undefined);
                    },
                    flags: () => {
                        _isDirty();
                        return this._getPermissions();
                    },
                    isData: () => {
                        return this._isData();
                    },
                    /**
                    * Fired when node is removed
                    *
                    * @event onRemoved
                    * @param {Object} data Object with 'key' property related to the removed node
                    */
                    onRemoved: this._onRemoved.event,
                    /**
                    * Fired when node is added
                    *
                    * @event onAdded
                    * @param {Object} data Object with 'key', 'node', 'flags' properties related to the added node
                    * <br/>'value' additional property is present for data node
                    */
                    onAdded: this._onAdded.event
                };
                if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Read) === SWAC.DPC.Permissions.Read)) {
                    var getter = (key) => {
                        _isDirty();
                        return this._get(uuid, key);
                    };
                    if (this._isProxy && this._mustForward(uuid)) {
                        accessor["beginGet"] = getter;
                    }
                    else {
                        accessor["get"] = getter;
                        /**
                        * Fired when data node is going to be changed
                        *
                        * @event onBeforeValueChanged
                        * @param {Object} validateObj  validatedObj Object containing the following properties: key, currentValue, value and reject
                        * <br/>key is the key of data node
                        * <br/>currentValue is the current value of data node before updating
                        * <br/>value is the new value to set into data node
                        * <br/>reject is a boolean that specifies if value can be accepted or not
                        */
                        accessor["onBeforeValueChanged"] = this._onBeforeValueChanged.event;
                    }
                    /**
                    * Fired when content of node is changed
                    *
                    * @event onValueChanged
                    * @param {Object} data Object with 'key', 'value' and 'oldValue' properties related to the modified node
                    */
                    accessor["onValueChanged"] = this._onValueChanged.event;
                }
                if (this._mine(uuid) || ((this._getflags() & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write)) {
                    accessor["set"] = (key, value, type, flags, ...rest) => {
                        var r, diffPath = rest[0];
                        _isDirty();
                        r = this._set(uuid, key, value, type, flags, diffPath);
                        return (r instanceof SWAC.DPC.Data ? r.access(uuid) : undefined);
                    };
                    accessor["beginSet"] = (key, value, type, flags, ignoreTransaction) => {
                        var res = new SWAC.Defer();
                        if (this._dirty()) {
                            res.reject(new SWAC.Reason(17002));
                            return res.promise;
                        }
                        return this._beginSet(uuid, key, value, type, flags, ignoreTransaction);
                    };
                    accessor["beginMerge"] = (key, value, path, ignoreTransaction, mergeOptions) => {
                        var res = new SWAC.Defer();
                        if (this._dirty()) {
                            res.reject(new SWAC.Reason(17002));
                            return res.promise;
                        }
                        return this._beginMerge(uuid, key, value, path, ignoreTransaction, mergeOptions);
                    };
                    if (!this._isProxy) {
                        accessor["merge"] = (key, value, path, mergeOptions) => {
                            _isDirty();
                            return this._merge(uuid, key, value, path, mergeOptions);
                        };
                    }
                }
                // Only available on stubs (that is usually the original component within the iframe)
                if (this._canAdd(uuid)) { // Currently Add and Remove require same permissions
                    accessor["remove"] = (key) => {
                        _isDirty();
                        return this._remove(uuid, key);
                    };
                    accessor["add"] = (key, flags) => {
                        var r;
                        _isDirty();
                        r = this._add(uuid, key, flags);
                        return (r instanceof SWAC.DPC.Node ? r.access(uuid) : undefined);
                    };
                }
                return accessor;
            };
            this._checkKey(key, true, false, false);
            this._key = key;
            this._forwarder = (typeof (parent) === 'function') ? parent : undefined; // forwards proxy's calls to the original
            this._uuid = uuid;
            this._flags = this._normalizeFlags(flags);
            this._isProxy = ((this._flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy); // _isProxy: true is container, false is component
            this._isStub = ((this._flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub);
            this._onAdded = new SWAC.Eventing.Publisher('onAdded');
            this._onValueChanged = new SWAC.Eventing.Publisher('onValueChanged');
            this._onRemoved = new SWAC.Eventing.Publisher('onRemoved');
            this._onBeforeValueChanged = new SWAC.Eventing.Publisher('onBeforeValueChanged');
            this.onBeforeValueChanged = this._onBeforeValueChanged.event;
            if (parent instanceof SWAC.DPC.Node) {
                if ((parent._internal.mine(uuid))) {
                    this._parent = parent;
                    parent.add(uuid, key, flags, this);
                }
                else {
                    throw new SWAC.AccessViolationException(2001);
                }
            }
            else {
                this._parent = undefined;
            }
            this._internal = {
                forward: this._forward,
                getPublicNode: this._getPublicNode,
                fireOnAdded: this._fireOnAdded,
                fireOnRemoved: this._fireOnRemoved,
                fireOnValueChanged: this._fireOnValueChanged,
                fireOnBeforeValueChanged: this._fireOnBeforeValueChanged,
                dirty: this._dirty,
                mine: this._mine,
                nestedKey: this.nestedKey,
                _onBeforeValueChanged: this._onBeforeValueChanged,
                _onValueChanged: this._onValueChanged,
                _getPublicNode: this._getPublicNode,
                _uuid: this._uuid,
                _key: this._key,
                _parent: function get() {
                    return this._parent;
                },
                _children: function get() {
                    return this._children;
                }
            };
        }
        static _equals(object1, object2) {
            var retVal = true, object1Type = typeof (object1), object2Type = typeof (object2), i, object1PropList = null, object2PropList = null;
            if (object1Type !== object2Type) {
                // different types
                retVal = false;
            }
            else {
                if (object1Type === 'object') {
                    if (Array.isArray(object1) && Array.isArray(object2)) {
                        // check for arrays
                        if (object1.length !== (object2.length)) {
                            // different array lengths
                            retVal = false;
                        }
                        else {
                            for (i = 0; i < object1.length; i++) {
                                if (!SWAC_DPC_Node._equals(object1[i], object2[i])) {
                                    // different array items found
                                    retVal = false;
                                    break;
                                }
                            }
                        }
                    }
                    else {
                        if (Array.isArray(object1) || Array.isArray(object2)) {
                            // different objects
                            retVal = false;
                        }
                        else {
                            //check first null
                            if (object1 === null && object2 === null) {
                                retVal = true;
                            }
                            else if (object1 === null || object2 === null) {
                                retVal = false;
                            }
                            else {
                                // check for objects               
                                object1PropList = Object.getOwnPropertyNames(object1);
                                object2PropList = Object.getOwnPropertyNames(object2);
                                if (object1PropList.length !== object2PropList.length) {
                                    // different property counts
                                    retVal = false;
                                }
                                else {
                                    for (i = 0; i < object1PropList.length; i++) {
                                        // check for property
                                        if (object2PropList.indexOf(object1PropList[i]) === -1) {
                                            // property not found
                                            retVal = false;
                                            break;
                                        }
                                        else {
                                            // check for property value
                                            if (!SWAC_DPC_Node._equals(object1[object1PropList[i]], object2[object1PropList[i]])) {
                                                // different property value found
                                                retVal = false;
                                                break;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                else {
                    retVal = (object1 === object2);
                }
            }
            return retVal;
        }
        ;
        _checkKey(key, nullable, multipleKey, emptyStringKey) {
            if ((nullable === false) && ((key === null) || (key === undefined))) {
                throw new SWAC.InvalidArgumentException(3002);
            }
            if ((key !== null) && (key !== undefined)) {
                if (typeof (key) !== 'string') {
                    throw new SWAC.InvalidArgumentException(3003);
                }
                if ((multipleKey === false) && (key.indexOf('.') !== -1)) {
                    throw new SWAC.InvalidArgumentException(3004);
                }
                if ((key.indexOf('.') === 0) || ((key.length > 0) && (key.lastIndexOf('.') === (key.length - 1)))) {
                    throw new SWAC.InvalidArgumentException(3005);
                }
                if ((emptyStringKey === false) && (key.trim() === '')) {
                    throw new SWAC.InvalidArgumentException(3006);
                }
            }
            // dot checking is done looking at multipleKey parameter
            if (key && !key.match('^[a-zA-Z0-9_.]*$')) {
                throw new SWAC.InvalidArgumentException(3010);
            }
        }
        _normalizeFlags(flags) {
            var res = SWAC.DPC._internal.Flags.None;
            if ((typeof (flags) === 'string') ||
                (typeof (flags) === 'boolean') ||
                (typeof (flags) === 'function') ||
                ((typeof (flags) === 'object') && (flags !== null))) {
                throw new SWAC.InvalidArgumentException(3007);
            }
            if ((flags === null) || (flags === undefined)) {
                return (SWAC.DPC.Permissions.Read | SWAC.DPC.Permissions.Write);
            }
            if (flags < 0) {
                throw new SWAC.InvalidArgumentException(3007);
            }
            if ((flags & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) {
                res |= SWAC.DPC._internal.Flags.Stub;
            }
            if ((flags & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy) {
                res |= SWAC.DPC._internal.Flags.Proxy;
            }
            if ((flags & SWAC.DPC.Permissions.Read) === SWAC.DPC.Permissions.Read) {
                res |= SWAC.DPC.Permissions.Read;
            }
            if ((flags & SWAC.DPC.Permissions.Write) === SWAC.DPC.Permissions.Write) {
                res |= SWAC.DPC.Permissions.Write;
            }
            if (((res & SWAC.DPC._internal.Flags.Stub) === SWAC.DPC._internal.Flags.Stub) && ((res & SWAC.DPC._internal.Flags.Proxy) === SWAC.DPC._internal.Flags.Proxy)) {
                throw new SWAC.InvalidArgumentException(3001);
            }
            return res;
        }
        _isData() {
            return false;
        }
        ;
    };
}

class SWAC_DPC_Transaction {
    constructor(SWAC, parent) {
        this._id = null;
        this._actionsQueue = [];
        /**
        * Get transaction ID
        *
        * @method getId
        * @return {String} Transaction ID
        */
        this.getId = () => {
            return this._id;
        };
        this._fireOnTransaction = (data) => {
            this._onTransaction.notify({ id: data.transactionId, entries: data.entries }, true);
        };
        this._addInQueue = (key, content) => {
            this._actionsQueue.push({ key: key.substr(key.indexOf('.') + 1), value: content.value, path: content.path, type: content.type, flags: content.flags, promise: content.promise });
        };
        this._checkNode = (key) => {
            var retVal = false, dpc = null, _parent = null, _publicNode = this.parent._internal.getPublicNode();
            while (key.indexOf('.') > -1) {
                _parent = key.substr(0, key.lastIndexOf('.'));
                dpc = _publicNode.open(_parent);
                if (dpc) {
                    if (dpc instanceof this._SWAC.DPC.Node) {
                        retVal = true;
                    }
                    break;
                }
                else {
                    key = _parent;
                }
            }
            return retVal;
        };
        /**
        * Check if transaction is supported
        *
        * @method isSupported
        * @return {Boolean} true if transaction is supported otherwise false
        */
        this.isSupported = () => {
            var version = null, bootObj = null;
            if (MessagePort && this.parent._internal.iframe && (this.parent._internal.iframe.getIFrame() instanceof MessagePort)) { // Not supported in Shared Worker
                return false;
            }
            if (this._SWAC.Component && (this.parent instanceof this._SWAC.Component)) {
                version = this.parent.swacVersion;
            }
            else {
                bootObj = this._SWAC._internal.Utils.getBootObj();
                version = bootObj._internal.containerInfo.containerVersion;
            }
            return (this._SWAC._internal.Utils.checkVersion(version, '1.6.0') >= 0) ? true : false;
        };
        /**
        * Check if transaction is active
        *
        * @method isActive
        * @return {Boolean} true if transaction is active otherwise false
        */
        this.isActive = () => {
            return this._id ? true : false;
        };
        this._dpcSetBulk = (dpcObjList, transactionId) => {
            var _defer = new this._SWAC.Defer(), promiseArray = [], _publicNode = this.parent._internal.getPublicNode(), _currentValue = null, oldState = {
                transactionId: _publicNode.transactionId,
                transactionState: _publicNode.transactionState
            }, validationObj = {
                id: transactionId,
                entries: [],
                reject: false
            };
            // clear promise property
            dpcObjList.forEach((item) => {
                if (item.value) {
                    _currentValue = ((_publicNode.open(item.key) !== undefined) && (_publicNode.open(item.key) instanceof this._SWAC.DPC.Data) &&
                        ((_publicNode.open(item.key).flags() & this._SWAC.DPC.Permissions.Read) === this._SWAC.DPC.Permissions.Read)) ? _publicNode.open(item.key).get() : null;
                    validationObj.entries.push({ key: item.key, value: item.value, currentValue: _currentValue });
                }
            });
            this._onBeforeTransaction.notify(validationObj);
            if ((validationObj.reject === null) || (validationObj.reject === undefined)) {
                validationObj.reject = false;
            }
            if (validationObj.reject) {
                _defer.reject(new this._SWAC.Reason(17007));
                return _defer.promise;
            }
            _publicNode.transactionState = 'run';
            _publicNode.transactionId = transactionId;
            dpcObjList.forEach((dpc) => {
                if (!dpc.result || (dpc.result && !dpc.result.error)) {
                    promiseArray.push(this.parent._internal.setDpcOnTransaction(dpc));
                }
                else if (dpc.result && dpc.result.error) {
                    dpc.result.error = new this._SWAC.Reason(dpc.result.error.reasonCode);
                }
            });
            Promise.all(promiseArray).then((values) => {
                dpcObjList.forEach(function (item, index) {
                    var found = false;
                    values.forEach(function (valItem) {
                        if (valItem.key === item.key) {
                            found = true;
                        }
                    });
                    if (!found) {
                        delete item.value;
                        values.splice(index, 0, item);
                    }
                });
                this._onTransaction.notify({ id: _publicNode.transactionId, entries: values }, true);
                if (oldState.transactionId !== transactionId) {
                    _publicNode.transactionId = oldState.transactionId;
                    _publicNode.transactionState = oldState.transactionState;
                }
                else {
                    delete _publicNode.transactionState;
                    _publicNode.transactionId = null;
                }
                _defer.fulfill(values);
            });
            return _defer.promise;
        };
        /**
        * Start a transaction and finalizes it at the same time
        *
        * @method beginBulk
        * @param {Object} dpcObjList list of dpc and related new values
        * @return {Object} an object defer.promise
        */
        this.beginBulk = (dpcObjList) => {
            return this._beginBulk(dpcObjList);
        };
        this._beginBulk = (dpcObjList, noCheckForID) => {
            var retPromise, _outputItem = null, _errorCount = 0, _publicNode = this.parent._internal.getPublicNode(), _parentCall = (typeof noCheckForID !== 'undefined') ? true : false;
            if (!this.isSupported()) {
                return Promise.reject().catch(() => { throw new this._SWAC.Reason(17014); });
            }
            if (!_parentCall && (this._id !== null)) {
                return Promise.reject().catch(() => { throw new this._SWAC.Reason(18003); });
            }
            if (!Array.isArray(dpcObjList)) {
                return Promise.reject().catch(() => { throw new this._SWAC.Reason(18002); });
            }
            if (!_parentCall) {
                this._id = this._SWAC.Guid.generate();
            }
            if (this._SWAC.Component && (this.parent instanceof this._SWAC.Component)) {
                this.parent._internal.setTransactionId(this._id); // set for onValueChanged fire on beginSet
                this.parent._internal.setTransactionState('run');
                dpcObjList.forEach((item) => {
                    _outputItem = {
                        key: item.key,
                        result: {}
                    };
                    if ((_publicNode.open(item.key) === undefined) ||
                        (_publicNode.open(item.key) && ((_publicNode.open(item.key).flags() & this._SWAC.DPC.Permissions.Write) !== this._SWAC.DPC.Permissions.Write))) {
                        _outputItem.result.error = new this._SWAC.Reason(17001);
                        dpcObjList[dpcObjList.indexOf(item)].result = { error: new this._SWAC.Reason(17001) };
                        delete dpcObjList[dpcObjList.indexOf(item)].value;
                        delete dpcObjList[dpcObjList.indexOf(item)].path;
                        delete dpcObjList[dpcObjList.indexOf(item)].type;
                        delete dpcObjList[dpcObjList.indexOf(item)].flags;
                        _errorCount++;
                    }
                    else if (_publicNode.open(item.key) && (_publicNode.open(item.key) instanceof this._SWAC.DPC.Node)) {
                        _outputItem.result.error = new this._SWAC.Reason(17004);
                        dpcObjList[dpcObjList.indexOf(item)].result = { error: new this._SWAC.Reason(17004) };
                        delete dpcObjList[dpcObjList.indexOf(item)].value;
                        delete dpcObjList[dpcObjList.indexOf(item)].path;
                        delete dpcObjList[dpcObjList.indexOf(item)].type;
                        delete dpcObjList[dpcObjList.indexOf(item)].flags;
                        _errorCount++;
                    }
                });
                retPromise = new Promise((resolve, reject) => {
                    if (dpcObjList.length !== _errorCount) {
                        this._SWAC.Communication._internal.beginCall(this.parent.name(), this._SWAC.Config.TimeOuts.Internal, 'dpcSetBulk', [dpcObjList, this._id], true).then((values) => {
                            values.forEach((dpc) => {
                                if (dpc.result && dpc.result.error) {
                                    dpc.result.error = new this._SWAC.Reason(dpc.result.error.reasonCode);
                                }
                            });
                            this._onTransaction.notify({ id: this._id, entries: values }, true);
                            this._id = null;
                            this.parent._internal.setTransactionId(null);
                            resolve(values);
                        }, (reason) => {
                            this._id = null;
                            this.parent._internal.setTransactionId(null);
                            reject(new this._SWAC.Reason(reason.reasonCode));
                        });
                    }
                    else {
                        this._onTransaction.notify({ id: this._id, entries: dpcObjList }, true);
                        if (!_parentCall) {
                            this._id = null;
                        }
                        this.parent._internal.setTransactionId(null);
                        resolve(dpcObjList);
                    }
                });
            }
            else {
                dpcObjList.forEach((item) => {
                    _outputItem = {
                        key: item.key,
                        result: {}
                    };
                    if (!_publicNode.open(item.key) && !this._checkNode(item.key)) {
                        _outputItem.result.error = new this._SWAC.Reason(17003);
                        dpcObjList[dpcObjList.indexOf(item)].result = { error: new this._SWAC.Reason(17003) };
                        delete dpcObjList[dpcObjList.indexOf(item)].value;
                        delete dpcObjList[dpcObjList.indexOf(item)].path;
                        delete dpcObjList[dpcObjList.indexOf(item)].type;
                        delete dpcObjList[dpcObjList.indexOf(item)].flags;
                        _errorCount++;
                    }
                    else if (_publicNode.open(item.key) instanceof this._SWAC.DPC.Node) {
                        _outputItem.result.error = new this._SWAC.Reason(17004);
                        dpcObjList[dpcObjList.indexOf(item)].result = { error: new this._SWAC.Reason(17004) };
                        delete dpcObjList[dpcObjList.indexOf(item)].value;
                        delete dpcObjList[dpcObjList.indexOf(item)].path;
                        delete dpcObjList[dpcObjList.indexOf(item)].type;
                        delete dpcObjList[dpcObjList.indexOf(item)].flags;
                        _errorCount++;
                    }
                });
                retPromise = new Promise((resolve, reject) => {
                    if (dpcObjList.length !== _errorCount) {
                        this._dpcSetBulk(dpcObjList, this._id).then((data) => {
                            this._SWAC.Communication._internal.call(null, 'fireOnTransaction', [{ entries: data, transactionId: this._id }]);
                            this._id = null;
                            resolve(data);
                        }, (reason) => {
                            this._id = null;
                            reject(new this._SWAC.Reason(reason.reasonCode));
                        });
                    }
                    else {
                        this._onTransaction.notify({ id: this._id, entries: dpcObjList }, true);
                        this._id = null;
                        resolve(dpcObjList);
                    }
                });
            }
            return retPromise;
        };
        /**
        * Commit a transaction
        *
        * @method beginCommit
        * @return {Object} an object defer.promise
        */
        this.beginCommit = () => {
            var _defer = new this._SWAC.Defer(), bulkQueue = [];
            if (!this.isSupported()) {
                return Promise.reject().catch(() => { throw new this._SWAC.Reason(17014); });
            }
            if (!this._id) {
                return Promise.reject().catch(() => { throw new this._SWAC.Reason(17008); });
            }
            if (this._actionsQueue.length === 0) {
                return Promise.reject().catch(() => { throw new this._SWAC.Reason(17009); });
            }
            this._actionsQueue.forEach(function (item) {
                var _dpc = bulkQueue.find(function (i) {
                    return i.key === item.key;
                });
                if (_dpc) {
                    _dpc.value = item.value;
                }
                else {
                    bulkQueue.push({ key: item.key, value: item.value, path: item.path, type: item.type, flags: item.flags });
                }
            });
            this._beginBulk(bulkQueue, 'noCheckForID').then((v) => {
                v.forEach((elem) => {
                    this._actionsQueue.forEach((item) => {
                        if (item.key === elem.key) {
                            if (item && item.promise) {
                                if (elem.result.error) {
                                    item.promise.reject(new this._SWAC.Reason(elem.result.error.reasonCode));
                                }
                                else {
                                    if (!elem.result.hasOwnProperty('data')) {
                                        elem.result['data'] = undefined;
                                    }
                                    item.promise.fulfill(elem.result);
                                }
                            }
                        }
                    });
                });
                this._actionsQueue = [];
                this._id = null;
                _defer.fulfill(v);
            }, (reason) => {
                this._actionsQueue.forEach((item) => {
                    if (item && item.promise) {
                        item.promise.reject(new this._SWAC.Reason(reason.reasonCode));
                    }
                });
                this._actionsQueue = [];
                this._id = null;
                _defer.reject(new this._SWAC.Reason(reason.reasonCode));
            });
            return Promise.resolve(_defer.promise);
        };
        /**
        * Start a transaction
        *
        * @method start
        * @return {String} a string containing transaction id
        */
        this.start = () => {
            let transactionId;
            if (!this.isSupported()) {
                throw new this._SWAC.InvalidOperationException(5001);
            }
            if (this._id === null) {
                this._id = this._SWAC.Guid.generate();
                this.parent._internal.setTransactionId(this._id);
                this.parent._internal.setTransactionState('start');
            }
            transactionId = this._id;
            return transactionId;
        };
        /**
        * Cancel a transaction
        *
        * @method cancel
        * @return {Boolean} true in case of success otherwise false
        */
        this.cancel = (...rest) => {
            var retVal = false, _publicNode = null, reason = rest[0];
            if (!this.isSupported()) {
                throw new this._SWAC.InvalidOperationException(5001);
            }
            _publicNode = this.parent._internal.getPublicNode();
            if (_publicNode) {
                if (_publicNode.transactionState === 'start') {
                    if (this._actionsQueue.length > 0) {
                        this._actionsQueue.forEach((item) => {
                            if (item && item.promise) {
                                item.promise.reject(reason ? new this._SWAC.Reason(reason.reasonCode) : new this._SWAC.Reason(13009));
                            }
                        });
                    }
                    this._actionsQueue = [];
                    this._id = null;
                    this.parent._internal.setTransactionId(null);
                    retVal = true;
                }
                else if (_publicNode.transactionState === 'run') {
                    this._SWAC.Logging.log('Unable to cancel the transaction, transaction is in progress.', this._SWAC.Logging.Level.External);
                }
                else {
                    this._SWAC.Logging.log('Unable to cancel the transaction, transaction is not active.', this._SWAC.Logging.Level.External);
                }
            }
            return retVal;
        };
        this._internal = {
            addInQueue: this._addInQueue,
            dpcSetBulk: this._dpcSetBulk,
            fireOnTransaction: this._fireOnTransaction
        };
        this._SWAC = SWAC;
        this.parent = parent;
        this._onBeforeTransaction = new this._SWAC.Eventing.Publisher('onBeforeTransaction');
        this._onTransaction = new this._SWAC.Eventing.Publisher('onTransaction');
        this.onTransaction = this._onTransaction.event;
        this.onBeforeTransaction = this._onBeforeTransaction.event;
    }
}

class SWAC_Authentication {
    constructor(SWAC, peer) {
        this._containerDomain = '';
        this._defer = null;
        this._tlsMessageHandler = null;
        this._beginHandshake = (tlsHandler, tlsMessage, timeout) => {
            if (this._defer) {
                throw new this._SWAC.Exception(1007);
            }
            this._defer = new this._SWAC.Defer();
            if (this._SWAC.Config.TimeOuts.Enabled) {
                window.setTimeout(() => {
                    if (this._defer && this._defer.promise.status === 'pending') {
                        this._defer.reject(new this._SWAC.Reason(10001));
                    }
                }, timeout || this._SWAC.Config.TimeOuts.Authentication.Handshake);
            }
            this._tlsMessageHandler = tlsHandler;
            if (tlsMessage) { // hub initiated authentication
                this.sendMessage(tlsMessage);
            }
            return this._defer.promise;
        };
        this._setDomain = (containerDomain) => {
            this._containerDomain = containerDomain;
        };
        this._receiveMessage = (message) => {
            try {
                this._ensureHandshake();
                this._tlsMessageHandler(message, this);
            }
            catch (ex) {
                this._SWAC.Logging.log(ex.message, this._SWAC.Logging.Level.Internal);
            }
        };
        /**
         * Check if it is authenticated
         *
         * @method isAuthenticated
         * @return {boolean} true or false
         */
        this.isAuthenticated = () => {
            return (this._defer !== null && this._defer.promise.status === 'fulfilled') ? true : false;
        };
        /**
        * Send a message
        *
        * @method sendMessage
        * @param {Object} message message to send
        */
        this.sendMessage = (message) => {
            this._ensureHandshake();
            this._SWAC.Communication._internal.call(this._peer, 'tlsMessage', [message]);
        };
        /**
         * Authentication is accepted
         * Note: It should be called by component/container implementation before TLS end-handshake message is sent
         *
         * @method accept
         */
        this.accept = () => {
            this._ensureHandshake();
            this._defer.fulfill();
            this._onSuccess.notify({});
        };
        /**
         * Authentication is rejected and onFailure event is fired
         *
         * @method reject
         * @param {Object} reason reason of authentication failure
         */
        this.reject = (reason) => {
            this._ensureHandshake();
            this._defer.reject(reason);
            this._onFailure.notify({});
        };
        /**
         * Return container or component domain
         *
         * @method getDomain
         * @return {string} returns domain
         */
        this.getDomain = () => {
            var res = '', comp, regExpr, protocol, host, port;
            if (this._peer === null) {
                //component side
                res = this._containerDomain;
            }
            else {
                //container side
                comp = this._SWAC.Container._internal.getCmpList({ name: this._peer });
                if (comp instanceof this._SWAC.Component) {
                    res = comp._internal.getCurrentUrl();
                }
            }
            if ((res !== '') && (res !== null) && (res !== undefined)) {
                regExpr = new RegExp(/^(?:(?![^:@]+:[^:@\/]*@)([^:\/?#.]+):)?(?:\/\/)?((?:(([^:@]*):?([^:@]*))?@)?([^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/);
                res = regExpr.exec(res);
                regExpr = null;
                protocol = res[1];
                if (typeof protocol === 'undefined') {
                    res = res["input"];
                }
                else if (protocol === 'file') {
                    res = res[10];
                }
                else {
                    host = res[6];
                    port = res[7];
                    if ((port === '') || (port === null) || (port === undefined)) {
                        res = host;
                    }
                    else {
                        res = host + ':' + port;
                    }
                }
            }
            else {
                this._SWAC.Logging.log('domain not valid: ' + res, this._SWAC.Logging.Level.Internal);
            }
            return res;
        };
        this._SWAC = SWAC;
        this._peer = peer;
        this._onFailure = new this._SWAC.Eventing.Publisher('onFailure');
        this._onSuccess = new this._SWAC.Eventing.Publisher('onSuccess');
        this._session = this._SWAC.Guid.generate();
        this.onFailure = this._onFailure.event;
        this.onSuccess = this._onSuccess.event;
        this._internal = {
            receiveMessage: this._receiveMessage,
            beginHandshake: this._beginHandshake,
            setDomain: this._setDomain,
            session: this._session
        };
    }
    _ensureHandshake() {
        if (this._defer === null || this._tlsMessageHandler === null) {
            throw new this._SWAC.Exception(1008);
        }
        else if (this._defer && (this._defer.promise.status !== 'pending' && this._defer.promise.status !== 'fulfilled')) {
            throw new this._SWAC.Exception(1009);
        }
    }
}

class SWAC_Config {
    constructor(SWACInstance) {
        /**
        * Numeric level of detail for log messages
        * @description(-1 no logs, 0 for External logs, 1 for Internal logs in addition of External ones)
        * @type Numeric
        * @default -1
        */
        this.LevelLog = -1;
        /**
         * Timeout settings
         *
         * @type Object
         */
        this.TimeOuts = {
            /**
            * Enable the TimeOuts settings
            * @type Boolean
            * @default true
            */
            Enabled: true,
            /**
            * Timeout for component creation
            * @type Number
            * @default 5000
            */
            Create: 5000,
            /**
            * Timeout for component removal
            * @type Number
            * @default 2000
            */
            Remove: 2000,
            /**
            * Timeout for components clean up
            * @type Number
            * @default 20000
            */
            CleanUp: 20000,
            /**
            * Timeout for internal calls
            * @type Number
            * @default 1000
            */
            Internal: 1000,
            /**
            * Timeout for components closing
            * @type Number
            * @default 60000
            */
            Close: 60000,
            /**
            * Component proxy timeout objet
            * @type Object
            */
            Proxy: {
                /**
                * Timeout for function callback in proxy
                * @type Number
                * @default 2000
                */
                Functions: 2000,
                /**
                * Timeout for an event in proxy
                * @type Number
                * @default 1000
                */
                Events: 1000
            },
            /**
            * Authentication timeout object
            * @type Object
            */
            Authentication: {
                /**
                * Timeout for authentication handshake
                * @type Number
                * @default 10000
                */
                Handshake: 10000
            }
        };
        /**
         * Container settings
         * @type Object
         */
        this.Container = {
            /**
            * @deprecated
            */
            URLs: {
                /**
                * @deprecated
                */
                get BaseLibrary() {
                    return '';
                },
                /**
                * @deprecated
                */
                set BaseLibrary(value) {
                    console.warn('BaseLibrary configuration is deprecated');
                }
            },
            /**
            * Authentication configuration object
            * @type Object
            */
            Authentication: {
                /**
                * Specify if an authentication is required
                * @type Boolean
                * @default false
                */
                Request: false,
                /**
                * Transport Layer Security handler
                * @type Object
                * @default null
                */
                TlsHandler: () => undefined // no handler set is equal to "no authentication supported"
            },
            /**
            * Other kits behaviors object
            * @type Object
            */
            Behaviors: {
                /**
                * Specify if all components will be closed after timeout
                * @type Boolean
                * @default true
                */
                CloseOnCleanUpTimeOut: true,
                /**
                * Specify if all components require value in onValueChanged DPC event
                * @type Boolean
                * @default false
                */
                AddDpcValues: false,
                /**
                * The amount of seconds to wait for activating the component removal on redirect
                * @type Number
                * @default 5
                */
                ActivateRemoveOnRedirect: 5
            },
            /**
            * Option to share timeouts between Container and Component
            * @type Boolean
            * @default true
            */
            ShareTimeOuts: true
        };
        /**
         * SharedWorker settings
         * @type Object
         */
        this.SharedWorker = {
            /**
             * The amount of milliseconds to wait between checks to verify component existence
             * @type Numeric
             * @default 5000
             */
            LifeCyclePingFrequency: 5000
        };
        /**
        * List of extensions
        * @method Extensions
        * @type Object
        */
        this.Extensions = {};
        /**
         * Control settings
         * @type Object
         */
        this.Control = {
            /**
            * @deprecated
            */
            URLs: {
                /**
                * @deprecated
                */
                get BaseLibrary() {
                    return '';
                },
                /**
                * @deprecated
                */
                set BaseLibrary(value) {
                    console.warn('BaseLibrary configuration is deprecated');
                }
            },
            /**
             * Extensions allows Custom Controls to work with "domain-specific" functionality provided by containers
             * @type Object
             */
            Extensions: {}
        };
        this.TimeOuts.Enabled = (function () {
            let _defaultValue = true, _timeoutEnabledObj = SWACInstance._internal.Utils.getItemFromSessionStorage('swac.timeouts.enabled');
            if (_timeoutEnabledObj.found) {
                return (_timeoutEnabledObj.type === 'boolean') ? _timeoutEnabledObj.value : _defaultValue;
            }
            else {
                return _defaultValue;
            }
        })();
    }
}

class SWAC_CommunicationClass {
    constructor(SWAC, connObj) {
        this._callbacks = {}; // List of all callbacks (as promises), to be identified by generated GUID
        this._exposedHub = null;
        this._encodedBase = null;
        this._encodedWebCCBase = null;
        this._isSourceComponent = (source) => {
            var obj = this._checkWorker(source);
            if (!obj.result) {
                obj = this._checkSharedWorker(source);
            }
            if (obj.result) {
                return obj.container;
            }
            else if (source === window.parent) { // If the source was the parent object, it must have been a container
                return false;
            }
            return true;
        };
        this._postMessage = (wnd, message, targetOrigin) => {
            if (this._sharedWorkerConnectionObject) {
                this._sharedWorkerConnectionObject.postMessage(message, targetOrigin);
            }
            else {
                if (wnd && !wnd.closed) {
                    if (this._checkWorker(wnd).result || this._checkSharedWorker(wnd).result) {
                        var _bootObj = this.SWAC._internal.Utils.getBootObj();
                        if (_bootObj && _bootObj._internal.SWConList && _bootObj._internal.SWConList.length > 0) {
                            _bootObj._internal.SWConList[0].postMessage(message);
                        }
                        else {
                            if (wnd.postMessage) {
                                wnd.postMessage(message);
                            }
                        }
                    }
                    else if (wnd === window.parent && window.parent === self && typeof window['swacPostMessage'] === 'function') {
                        window['swacPostMessage'](message, targetOrigin);
                    }
                    else {
                        wnd.postMessage(message, targetOrigin);
                    }
                }
            }
        };
        this._handleBootMessage = (source, content, origin) => {
            var component, liburl = '', auth, cmpnt, iframe, configExtensions, timeoutEnabledObj = null, theMsg, i, theSource = [], p;
            // function to avoid changes during minification or coverage process
            function createDefineExtension() {
                let fn = '(id, factory) => {\n' +
                    'var swacInstance = (this && this.SWAC) || (globalThis.hasOwnProperty(\'SWACBoot\') ? globalThis[\'SWACBoot\']._internal.swacRef : globalThis[\'WebCC\']._internal.swacRef);\n' +
                    'swacInstance.Hub.prototype.Extensions[id] = factory;\n};';
                return 'globalThis.defineExtension = ' + fn;
            }
            switch (content.message) {
                case 'ping':
                    if (typeof this.SWAC.Container === 'undefined') {
                        break;
                    }
                    component = this.SWAC.Container._internal.identify.call(this.SWAC.Container, source);
                    if (!component) { // component has been removed
                        break;
                    }
                    if (!content.swacBaseLoaded) {
                        if (!this._encodedBase) {
                            this._encodedBase = this.SWAC._internal.getBase();
                        }
                        liburl = this._encodedBase;
                    }
                    auth = this.SWAC.Config.Container.Authentication.TlsHandler ? this.SWAC.Config.Container.Authentication.Request ? 'req' : 'can' : 'no';
                    component.lastUrl = origin;
                    if (content.attributes) {
                        component.attributes = content.attributes;
                    }
                    if ((content.authentication === 'req' && auth === 'no') || (typeof liburl !== 'string')) {
                        theMsg = {
                            message: 'peng',
                            reason: (content.authentication === 'req' && auth === 'no') ? 'Authentication not supported' : 'No appropriate SWAC library'
                        };
                        this._postMessage(source, this._createMessage('boot', theMsg), '*');
                        this.SWAC.Container._internal.discard(source);
                    }
                    else {
                        component.authentication = content.authentication === 'req';
                        timeoutEnabledObj = this.SWAC._internal.Utils.getItemFromSessionStorage('swac.timeouts.enabled');
                        if (timeoutEnabledObj.found && timeoutEnabledObj.type === 'boolean') {
                            this.SWAC.Config.TimeOuts.Enabled = timeoutEnabledObj.value;
                        }
                        theMsg = {
                            message: 'pong',
                            url: liburl,
                            name: component.name,
                            type: component.type,
                            authentication: (content.authentication === 'req') ? 'can' : auth,
                            containerVersion: this.SWAC.version,
                            namespace: 'SWAC',
                            timeouts: (this.SWAC.Config.Container.ShareTimeOuts || (timeoutEnabledObj.found && timeoutEnabledObj.type === 'boolean')) ? this.SWAC.Config.TimeOuts : undefined,
                            _internal: {}
                        };
                        if ((component.settings.flavor.toLowerCase() === 'webworkermodule') || (component.settings.flavor.toLowerCase() === 'sharedworkermodule')) {
                            theMsg.flavor = component.settings.flavor.toLowerCase();
                        }
                        if (content.attributes && content.attributes.control) {
                            configExtensions = (this.SWAC.Config.Control.Extensions &&
                                (Object.keys(this.SWAC.Config.Control.Extensions).length > 0 &&
                                    this.SWAC.Config.Control.Extensions.constructor === Object)) ?
                                this.SWAC.Config.Control.Extensions :
                                this.SWAC.Config.Extensions;
                        }
                        else {
                            configExtensions = this.SWAC.Config.Extensions;
                        }
                        if (content.extensions && configExtensions) {
                            for (i = 0; i < content.extensions.length; i++) {
                                theMsg.extensions = theMsg.extensions || [];
                                if (configExtensions[content.extensions[i]]) {
                                    theMsg.extensions.push(configExtensions[content.extensions[i]]);
                                }
                                else {
                                    theMsg.extensions.push('$$unknownExtension$$');
                                }
                            }
                        }
                        theMsg.extensions = theMsg.extensions || [];
                        if (content.attributes && content.attributes.control) {
                            if (!this._encodedWebCCBase) {
                                this._encodedWebCCBase = this.SWAC._internal.getWebCCBase();
                            }
                            liburl = this._encodedWebCCBase;
                            theMsg.extensions.unshift(liburl);
                        }
                        if (theMsg.extensions.length > 0) {
                            theMsg.extensions.unshift('data:text/javascript;base64,' + window.btoa(createDefineExtension()));
                        }
                        this._postMessage(source, this._createMessage('boot', theMsg), '*');
                    }
                    break;
                case 'ok':
                    if (typeof this.SWAC.Container === 'undefined') {
                        break;
                    }
                    component = this.SWAC.Container._internal.identify.call(this.SWAC.Container, source); //creation info are available only before accept
                    if (this.SWAC.Container._internal.accept(source)) {
                        // Call is synchronous, public component will be created afterwards
                        theSource = this.SWAC._internal.Utils.getFullName() || ['<root>'];
                        theSource.push(component.iframe.name);
                        theMsg = {
                            message: 'ok2',
                            details: {
                                path: theSource
                            }
                        };
                        if (component.settings && typeof component.settings['designMode'] === 'boolean') {
                            theMsg.details['designMode'] = component.settings['designMode'];
                        }
                        if (typeof this.SWAC.Container.getLanguage === 'function') {
                            theMsg.details['language'] = this.SWAC.Container.getLanguage();
                        }
                        if (component.settings && (typeof component.settings.addDpcValues !== 'undefined')) {
                            theMsg.details['addDpcValues'] = component.settings.addDpcValues;
                        }
                        else {
                            theMsg.details['addDpcValues'] = this.SWAC.Config.Container.Behaviors.AddDpcValues;
                        }
                        theMsg.details['flavor'] = component.settings.flavor;
                        this._postMessage(source, this._createMessage('boot', theMsg), '*');
                    }
                    else {
                        cmpnt = this.SWAC.Container._internal.identify.call(this.SWAC.Container, source);
                        if (typeof cmpnt !== 'undefined') {
                            iframe = (cmpnt instanceof this.SWAC.Component) ? cmpnt._internal.iframe : cmpnt.iframe;
                            this.SWAC.Container._internal.remove(typeof cmpnt.name === 'function' ? cmpnt.name() : cmpnt.name, iframe, new this.SWAC.Reason(15004));
                            iframe = null;
                            this.SWAC.Logging.log('Dual boot detected. Component has been removed.', this.SWAC.Logging.Level.External);
                        }
                    }
                    break;
                case 'failed':
                    if (typeof this.SWAC.Container === 'undefined') {
                        break;
                    }
                    this.SWAC.Container._internal.discard(source);
                    break;
                case 'pong':
                    break;
                case 'ok2':
                    if ((typeof content.details !== 'undefined') && (typeof content.details.path !== 'undefined')) {
                        this.SWAC.Logging.log('Component Accepted: ' + content.details.path[content.details.path.length - 1], this.SWAC.Logging.Level.External);
                    }
                    var _bootObj = this.SWAC._internal.Utils.getBootObj();
                    if (_bootObj && typeof _bootObj._internal !== 'undefined') {
                        if (!content.details) {
                            _bootObj._internal.containerInfo['details'] = {
                                path: ['<root>']
                            };
                        }
                        // merge ok2 message info into containerInfo object
                        for (p in content) {
                            if (p !== 'message' && content.hasOwnProperty(p)) {
                                if (!_bootObj._internal.containerInfo.hasOwnProperty(p)) {
                                    _bootObj._internal.containerInfo[p] = content[p];
                                }
                            }
                        }
                    }
                    break;
                default:
                    this.SWAC.Logging.log('Unknown boot message', this.SWAC.Logging.Level.External);
            }
        };
        this._acknowledgeCall = (targetWnd, guid, hasError, value, messageContent) => {
            var msg = '', decoreMsg = function (msg, orig) {
                if (orig && orig.d && orig.o) {
                    msg['o'] = orig.d; //swap d & o
                    msg['d'] = orig.o;
                }
                return msg;
            };
            if (hasError) {
                if (targetWnd) {
                    try {
                        if ((value instanceof this.SWAC.Reason) || (value !== null && (typeof value !== 'undefined'))) {
                            msg = { t: 'result', g: guid, v: value, s: 1, e: 0 };
                        }
                        else {
                            msg = { t: 'result', g: guid, e: 1 };
                        }
                        decoreMsg(msg, messageContent);
                        this._postMessage(targetWnd, this._createMessage('msg', msg), '*');
                    }
                    catch (e) {
                        this.SWAC.Logging.log('AcknowledgeCall: ' + e.message, this.SWAC.Logging.Level.Internal);
                    }
                }
                return;
            }
            if ((value !== null) && (typeof value === 'object') && (typeof value['then'] === 'function')) {
                // This is a promise, do not return a result, but prolong call
                if (targetWnd) {
                    if (!value.noProlong) {
                        msg = { t: 'prolong', g: guid };
                        decoreMsg(msg, messageContent);
                        this._postMessage(targetWnd, this._createMessage('msg', msg), '*');
                    }
                }
                value.then((value) => {
                    if (targetWnd) {
                        let msg = { t: 'result', g: guid, v: value, s: 0, e: 0 }; // s=0 -> fulfilled
                        decoreMsg(msg, messageContent);
                        this._postMessage(targetWnd, this._createMessage('msg', msg), '*');
                    }
                }, (reason) => {
                    if (targetWnd) {
                        let msg = { t: 'result', g: guid, v: reason, s: 1, e: 0 }; // s=1 -> rejected
                        decoreMsg(msg, messageContent);
                        this._postMessage(targetWnd, this._createMessage('msg', msg), '*');
                    }
                });
            }
            else // Plain Old JavaScript Object
             {
                if (targetWnd) {
                    msg = { t: 'result', g: guid, v: value, e: 0 };
                    decoreMsg(msg, messageContent);
                    this._postMessage(targetWnd, this._createMessage('msg', msg), '*');
                }
            }
        };
        this._handleInternalMessage = (source, content, origin) => {
            var guid = content.g, mybag = null, bag = null, value = null, com = null, createHandler = (hasError) => {
                return (valReason) => {
                    if (typeof guid === 'string') {
                        this._acknowledgeCall(source, guid, hasError, valReason, content);
                    }
                };
            };
            if (this._isSourceComponent(source)) {
                if (typeof this.SWAC.Container === 'undefined') {
                    return;
                }
                com = this.SWAC.Container._internal.identify.call(this.SWAC.Container, source);
                if (com instanceof this.SWAC.Component && !this._checkWorker(source).result) {
                    com._internal.setCurrentUrl(origin);
                }
            }
            else {
                if (this._exposedHub) {
                    this._exposedHub._internal.setDomain(origin);
                }
            }
            switch (content.t) {
                case 'call':
                    if (this._isSourceComponent(source)) {
                        if (typeof this.SWAC.Container === 'undefined') {
                            break;
                        }
                        com = this.SWAC.Container._internal.identify.call(this.SWAC.Container, source);
                        if (com && com._internal[content.m]) {
                            //backward compatibility
                            let params = content.a ? content.a : [];
                            if (typeof content.o === 'undefined') {
                                content['o'] = JSON.parse(com.fullname());
                            }
                            if (params) {
                                params.push(content.o);
                            }
                            value = com._internal[content.m].apply(content, params);
                            createHandler(false)(value);
                        }
                        else {
                            createHandler(true)(null);
                        }
                    }
                    else {
                        if (this._exposedHub && this._exposedHub._internal[content.m]) {
                            value = this._exposedHub._internal[content.m].apply(this._exposedHub, content.a);
                            createHandler(false)(value);
                        }
                        else {
                            createHandler(true)(null);
                        }
                    }
                    break;
                case 'begin':
                    if (this._isSourceComponent(source)) {
                        if (typeof this.SWAC.Container === 'undefined') {
                            break;
                        }
                        com = this.SWAC.Container._internal.identify.call(this.SWAC.Container, source);
                        if (com && com._internal[content.m]) {
                            //backward compatibility
                            if (typeof content.o === 'undefined') {
                                content['o'] = this.SWAC._internal.Utils.getFullName() || ['<root>'];
                                content['o'].push(com.name());
                            }
                            if (content.m === 'beginRequestService') {
                                com._internal[content.m](content).then(createHandler(false), createHandler(true));
                            }
                            else {
                                com._internal[content.m].apply(content, content.a).then(createHandler(false), createHandler(true));
                            }
                        }
                        else {
                            createHandler(true)(null);
                        }
                    }
                    else {
                        if (this._exposedHub && this._exposedHub._internal[content.m]) {
                            this._exposedHub._internal[content.m].apply(this._exposedHub, content.a).then(createHandler(false), createHandler(true));
                        }
                        else {
                            createHandler(true)(null);
                        }
                    }
                    break;
                case 'prolong':
                    // The method on the other side returned a promise instead of a value; kill timer, because value/reason will be handled async and is not limited by the time-out
                    mybag = this._callbacks[guid];
                    if (mybag) {
                        mybag.prolonged = true; // is not subject to time-out
                        if (this.SWAC.Config.TimeOuts.Enabled) {
                            window.clearTimeout(mybag.timer);
                        }
                    }
                    break;
                case 'result':
                    // Resolve callback (promise) from array and fire it
                    bag = this._callbacks[guid];
                    if (bag) {
                        bag.handled = true;
                        if (this.SWAC.Config.TimeOuts.Enabled) {
                            window.clearTimeout(bag.timer);
                        }
                        if (content.e) {
                            bag.promise.reject(new this.SWAC.Reason(11008));
                        }
                        else if (content.s) {
                            bag.promise.reject(content.v);
                        }
                        else {
                            bag.promise.fulfill(content.v);
                        }
                    }
                    delete this._callbacks[guid];
                    break;
                default:
                    this.SWAC.Logging.log('Unknown internal message: ' + content.t, this.SWAC.Logging.Level.Internal);
            }
        };
        this._manageUserMessage = (data) => {
            if (typeof data.name !== 'undefined' && typeof data.value !== 'undefined') {
                switch (data.name) {
                    case 'timeouts.enabled':
                        if (typeof data.value === 'boolean') {
                            this.SWAC.Config.TimeOuts.Enabled = data.value;
                        }
                        else {
                            return;
                        }
                        break;
                    default:
                        return;
                }
                if (this.SWAC.Container) {
                    this.SWAC.Container._internal.getCmpList().forEach((cmp) => {
                        this._postMessage(cmp._internal.iframe.contentWindow, JSON.stringify(data), '*');
                        cmp = null;
                    });
                }
            }
        };
        this._msgRouter = (dest) => {
            var fullname = this.SWAC._internal.Utils.getFullName() || ['<root>'], indexOfD = dest.indexOf(fullname[0]), indexOfF = fullname.indexOf(dest[0]), ret = {
                here: true,
                dest: null
            };
            if (indexOfD === 0 && indexOfF === 0) {
                // same root
                if (dest.length !== fullname.length) {
                    ret.here = false;
                    if (dest.length > fullname.length) {
                        ret.dest = dest[fullname.length]; // child
                    }
                }
            }
            else if (indexOfD !== -1) {
                if ((dest.length - indexOfD) !== fullname.length) {
                    ret.here = false;
                    if ((dest.length - indexOfD) > fullname.length) {
                        ret.dest = dest[fullname.length + indexOfD]; // child
                    }
                }
            }
            else if (indexOfF !== -1) {
                if (dest.length !== (fullname.length - indexOfF)) {
                    ret.here = false;
                    if (dest.length > (fullname.length - indexOfF)) {
                        ret.dest = dest[fullname.length - indexOfF]; // child
                    }
                }
            }
            else {
                ret['lost'] = true;
            }
            return ret;
        };
        this._cleanCallbacks = (name) => {
            for (var guid in this._callbacks) {
                if (this._callbacks.hasOwnProperty(guid)) {
                    if (this._callbacks[guid].componentName === name) {
                        delete this._callbacks[guid];
                    }
                }
            }
        };
        this._receiveMessage = (event) => {
            let data = {}, forwardMsg = event.data, moveDir = null, destWnd = null; // forward up as default
            if ((typeof (event.data) === 'string') && (event.data.length > 0)) {
                try {
                    data = JSON.parse(event.data);
                    if (data && data.hasOwnProperty('type') && data['type'] === 'swac') {
                        this._manageUserMessage(data);
                        return;
                    }
                    else if (!data || !data.t || !data.c) {
                        throw new Error('Incompatible message received');
                    }
                    else if (data.t !== 'boot' && data.t !== 'msg') {
                        throw new Error('Unknown message received: ' + data.t);
                    }
                    else if (data.c && data.c.d) { // destination available
                        if (globalThis['SWAC']) {
                            let bootInstance = globalThis['SWACBoot'] || globalThis['WebCC'];
                            if (globalThis['SWAC'] && (bootInstance && bootInstance._internal.swacRef && bootInstance._internal.swacRef.version)) {
                                if (globalThis['SWAC'].version !== bootInstance._internal.swacRef.version) {
                                    return; // bundle with multiple SWAC versions
                                }
                            }
                        }
                        moveDir = this._msgRouter(data.c.d);
                        if (moveDir.here) { // destination is current window
                            if (event.source === window.parent) { //source is the container
                                if (!this.SWAC.Communication._internal.hasOwnProperty('isBootInstace')) {
                                    return;
                                }
                            }
                            else { // check is source is a child
                                if (this.SWAC.hasOwnProperty('Container')) {
                                    if (!this._checkWorker(event.srcElement).result && !this._checkSharedWorker(event.srcElement).result) {
                                        if (this.SWAC.Container._internal.identify.call(this.SWAC.Container, event.source) === null) {
                                            return;
                                        }
                                    }
                                }
                            }
                        }
                        else if (moveDir.dest) { // destination is a child
                            let destWnd = this._identifyTarget(moveDir.dest);
                            if (this.SWAC.hasOwnProperty('Container')) {
                                if (!this._checkWorker(event.srcElement).result && !this._checkSharedWorker(event.srcElement).result) {
                                    if (this.SWAC.Container._internal.identify.call(this.SWAC.Container, destWnd) === null) {
                                        return;
                                    }
                                }
                            }
                        }
                        else { // destination is parent container
                            if (!this.SWAC.Communication._internal.hasOwnProperty('isBootInstace')) {
                                return;
                            }
                        }
                    }
                    else { // no destination
                        if (event.source === window.parent) {
                            if (!this.SWAC.Communication._internal.hasOwnProperty('isBootInstace')) {
                                return;
                            }
                        }
                        else {
                            if (this.SWAC.hasOwnProperty('Container')) {
                                if (!this._checkWorker(event.srcElement).result && !this._checkSharedWorker(event.srcElement).result) {
                                    if (this.SWAC.Container._internal.identify.call(this.SWAC.Container, event.source) === null) {
                                        return;
                                    }
                                }
                            }
                        }
                    }
                    if (moveDir != null) {
                        // forward strategy
                        moveDir = this._msgRouter(data.c.d);
                        if (!moveDir.here) { // always false in shared worker
                            if (typeof data.c.f === 'undefined') { // add f
                                data.c['f'] = true;
                                forwardMsg = JSON.stringify(data);
                            }
                            destWnd = this._identifyTarget(moveDir.dest); // old boot support ... no fullname -> assigned root -> probably forward down to a wrong child
                            if (destWnd !== null) {
                                this._postMessage(destWnd, forwardMsg, '*');
                                return;
                            }
                        }
                    }
                }
                catch (e) {
                    this.SWAC.Logging.log('Error in receiving message (' + e + ')', this.SWAC.Logging.Level.External);
                    return;
                }
                switch (data.t) {
                    case 'boot': // initial hand-shake
                        this._handleBootMessage((this._checkWorker(event.srcElement).result || this._checkSharedWorker(event.srcElement).result) ? event.srcElement : event.source, data.c, event.origin);
                        break;
                    case 'msg': // internal messages
                        this._handleInternalMessage((this._checkWorker(window).result || this._checkSharedWorker(window).result) ? window : (event.source ? event.source : event.srcElement), data.c, event.origin);
                        break;
                }
            }
            else {
                this.SWAC.Logging.log('A non-SWAC message has been received', this.SWAC.Logging.Level.External);
            }
        };
        this._identifyTarget = (to) => {
            var target;
            if (to === null || to === '' || to === undefined) {
                if (this._checkWorker(window).result || this._checkSharedWorker(window).result) {
                    return window;
                }
                return (window.opener && window.opener !== window) ? window.opener : window.parent;
            }
            else if (this._isWindow(to)) {
                return to;
            }
            else if (this.SWAC.Container) {
                if (this.SWAC.Container._internal.checkIframe(to)) {
                    target = this.SWAC.Container._internal.getCmpList({ name: to });
                    if (this.SWAC.Container._internal.isSWACComponent(target)) {
                        if (typeof target._internal.iframe.getIFrame === 'function') {
                            if (target._internal.iframe.getIFrame().contentWindow) {
                                return target._internal.iframe.getIFrame().contentWindow;
                            }
                            return target._internal.iframe.getIFrame();
                        }
                        return target._internal.iframe.contentWindow;
                    }
                }
                else {
                    this.SWAC.Logging.log('Unable to identify component because its integrity is compromised.', this.SWAC.Logging.Level.External);
                    this.SWAC.Container._internal.fireOnFailure(to, 'integrityCheck', 'Component integrity is compromised', false);
                    this.SWAC.Container._internal.remove(to, null, new this.SWAC.Reason(15005));
                    return null;
                }
            }
            return null;
        };
        this._callAndForget = (to, method, args, path) => {
            var targetWnd = null, newTo = to, bootObj = this.SWAC._internal.Utils.getBootObj(), fullname = (this._sharedWorkerConnectionObject ? this._sharedWorkerConnectionObject.fullname : this.SWAC._internal.Utils.getFullName()) || ['<root>'], parkTo = null, dest = null, msg, innerMsg;
            if (typeof to === 'string') {
                try {
                    parkTo = JSON.parse(to);
                    if (Array.isArray(parkTo)) {
                        dest = parkTo;
                        var moveDir = this._msgRouter(dest);
                        if (!moveDir.here) {
                            newTo = moveDir.dest;
                        }
                    }
                    else {
                        newTo = parkTo;
                    }
                }
                catch (e) {
                    // not a JSON array, simply the name
                    dest = fullname.slice(0);
                    dest.push(to);
                }
            }
            else {
                // parent message, calculate destination
                if (fullname.length > 1) {
                    dest = fullname.slice(0, fullname.length - 1);
                }
            }
            if (this._sharedWorkerConnectionObject) {
                targetWnd = this._sharedWorkerConnectionObject;
            }
            else if ((newTo === null || newTo === '' || newTo === undefined) && bootObj && bootObj._internal && bootObj._internal.SWConList && bootObj._internal.SWConList.length > 0) {
                targetWnd = bootObj._internal.SWConList;
            }
            else {
                targetWnd = this._identifyTarget(newTo);
            }
            // Only start postMessage and timer if there is an apropriate target component
            if (targetWnd && Array.isArray(targetWnd)) {
                targetWnd.forEach((connn) => {
                    innerMsg = { t: 'call', m: method, a: args, o: connn.fullname };
                    if (dest) {
                        innerMsg.d = dest;
                    }
                    msg = this._createMessage('msg', innerMsg);
                    this._postMessage(connn, msg, '*');
                });
            }
            else if (targetWnd) {
                innerMsg = { t: 'call', m: method, a: args, o: (path || fullname) };
                if (dest) {
                    innerMsg.d = dest;
                }
                msg = this._createMessage('msg', innerMsg);
                this._postMessage(targetWnd, msg, '*');
            }
            targetWnd = null;
        };
        this._beginCall = (to, timeout, method, args, isAsync, source, destination) => {
            var guid = this.SWAC.Guid.generate(), defer = new this.SWAC.Defer(), targetWnd = this._identifyTarget(to), t, res = 0, bag = {}, msg;
            // Ensure (probably not set) async argument gets turned into a real boolean
            isAsync = isAsync === true;
            // Only start postMessage and timer if there is an apropriate target component
            if (targetWnd) {
                // Handles the time-out only (rejecting the promise)
                t = () => {
                    if (timeout && this.SWAC.Config.TimeOuts.Enabled) {
                        res = setTimeout(() => {
                            if (!bag.handled && !bag.prolonged) {
                                switch (method) {
                                    case 'beginExpose':
                                    case 'show':
                                    case 'position':
                                    case 'ready':
                                    case 'bind':
                                    case 'beginRequestService':
                                    case 'beginRequestInterface':
                                    case 'dpcGet':
                                    case 'dpcSet':
                                    case 'dpcSetBulk':
                                    case 'dpcMerge':
                                        defer.reject(new this.SWAC.Reason(11001, 'Method: ' + method));
                                        break;
                                    case 'callService':
                                    case 'call':
                                        defer.reject(new this.SWAC.Reason(11002));
                                        break;
                                    case 'remove':
                                        defer.reject(new this.SWAC.Reason(11004));
                                        break;
                                    case 'cleanUp':
                                        defer.reject(new this.SWAC.Reason(11005));
                                        break;
                                    default:
                                        defer.reject(new this.SWAC.Reason(11006));
                                        break;
                                }
                            }
                            delete this._callbacks[guid];
                        }, timeout);
                    }
                    return res;
                };
                bag = {
                    guid: guid,
                    componentName: to,
                    promise: defer,
                    handled: false,
                    prolonged: false,
                    timer: t()
                };
                // Adds the callback information with the timer within the object
                this._callbacks[guid] = bag;
                if (!source) {
                    source = (this._sharedWorkerConnectionObject ? this._sharedWorkerConnectionObject.fullname : this.SWAC._internal.Utils.getFullName()) || ['<root>'];
                }
                msg = { t: isAsync ? 'begin' : 'call', g: guid, m: method, a: args, o: source };
                if (destination) {
                    msg['d'] = destination;
                }
                else if (!to) { // message to parent
                    if (source.length > 1) {
                        msg['d'] = source.slice(0, source.length - 1);
                    }
                }
                else {
                    msg['d'] = source.slice(0);
                    msg['d'].push(to);
                }
                msg = this._createMessage('msg', msg);
                this._postMessage(targetWnd, msg, '*');
                targetWnd = null;
            }
            else {
                defer.reject(new this.SWAC.Reason(11007));
            }
            return defer.promise;
        };
        this._fireEvent = (target, evtname, evtobject, inf, serviceEvent) => {
            var params = [evtname, evtobject, inf];
            if (serviceEvent !== undefined) { // additional parameter true to identify a service event
                params.push({ fromService: true });
            }
            this._callAndForget(target, 'fire', params);
        };
        this._dpcChanged = (to, key, type, content) => {
            if ((key.indexOf('public') === 0) || (key.indexOf('private') === 0)) {
                this._callAndForget(to, 'dpcChanged', [key, type, content]);
            }
        };
        this._beginDpcGet = (to, key) => {
            return this._beginCall(to, this.SWAC.Config.TimeOuts.Internal, 'dpcGet', [key]);
        };
        this._beginDpcSet = (to, key, type, content) => {
            return this._beginCall(to, this.SWAC.Config.TimeOuts.Internal, 'dpcSet', [key, type, content], true);
        };
        this._beginDpcMerge = (to, key, type, content) => {
            return this._beginCall(to, this.SWAC.Config.TimeOuts.Internal, 'dpcMerge', [key, type, content], true);
        };
        this._associateHub = (hub) => {
            this._exposedHub = hub;
        };
        this._deactivate = () => {
            if (this._sharedWorkerConnectionObject) {
                this._sharedWorkerConnectionObject.removeEventListener('message', this._receiveMessage);
            }
            else {
                var _bootObj = this.SWAC._internal.Utils.getBootObj();
                if (_bootObj && _bootObj._internal.SWConList && _bootObj._internal.SWConList.length === 1) {
                    _bootObj._internal.SWConList[0].removeEventListener('message', this._receiveMessage);
                }
                else {
                    window.removeEventListener('message', this._receiveMessage);
                }
            }
        };
        this._activate = () => {
            if (this._sharedWorkerConnectionObject) {
                this._sharedWorkerConnectionObject.addEventListener('message', this._receiveMessage, false);
            }
            else {
                var _bootObj = this.SWAC._internal.Utils.getBootObj();
                if (_bootObj && _bootObj._internal.SWConList && _bootObj._internal.SWConList.length === 1) {
                    _bootObj._internal.SWConList[0].addEventListener('message', this._receiveMessage, false);
                }
                else {
                    globalThis.addEventListener('message', this._receiveMessage, false);
                    globalThis.addEventListener('unload', () => {
                        globalThis.removeEventListener('message', this._receiveMessage);
                    });
                }
            }
        };
        this._internal = {
            beginCall: this._beginCall,
            call: this._callAndForget,
            fire: this._fireEvent,
            dpcChanged: this._dpcChanged,
            beginDpcGet: this._beginDpcGet,
            beginDpcSet: this._beginDpcSet,
            beginDpcMerge: this._beginDpcMerge,
            associateHub: this._associateHub,
            deactivate: this._deactivate,
            activate: this._activate,
            receiveMessage: this._receiveMessage,
            cleanCallbacks: this._cleanCallbacks
        };
        this.SWAC = SWAC;
        this._sharedWorkerConnectionObject = connObj;
        this._activate();
    }
    _checkWorker(obj) {
        let window = self;
        if ((typeof Worker !== 'undefined') && (obj instanceof Worker)) { // Container side
            return {
                result: true,
                container: true
            };
        }
        if ((typeof window['WorkerGlobalScope'] !== 'undefined') && (obj instanceof window['WorkerGlobalScope'])) { // IE support for Component side
            return {
                result: true,
                container: false
            };
        }
        if ((typeof window['DedicatedWorkerGlobalScope'] !== 'undefined') && (obj instanceof window['DedicatedWorkerGlobalScope'])) { // Chrome support for Component side
            return {
                result: true,
                container: false
            };
        }
        return {
            result: false,
            container: null
        };
    }
    _checkSharedWorker(obj) {
        // Note: obj can be a ConnectioObj but it cannot be managed as shared worker
        let window = self;
        if ((typeof MessagePort !== 'undefined') && (obj instanceof MessagePort)) {
            return {
                result: true,
                container: true
            };
        }
        if ((typeof window['SharedWorkerGlobalScope'] !== 'undefined') && (obj instanceof window['SharedWorkerGlobalScope'])) { // Chrome support for Component side
            return {
                result: true,
                container: false
            };
        }
        return {
            result: false,
            container: null
        };
    }
    _isWindow(obj) {
        if (typeof (window.constructor) === 'undefined') {
            return obj instanceof window.constructor;
        }
        else {
            return obj.window === obj;
        }
    }
    _createMessage(msgType, content) {
        return JSON.stringify({ t: msgType, c: content });
    }
}

/**
 * Hub object for SWAC components
 *
 * @class Hub
 * @constructor
 * @param {object} original public interface of component that exposes methods and events
 */
class SWAC_Hub {
    constructor(original, ...rest) {
        //KK remove window.SWAC
        this.SWAC = window['SWAC'] || (window.hasOwnProperty("SWACBoot") ? window['SWACBoot']._internal.swacRef : window['WebCC']._internal.swacRef);
        this._communicationObj = this.SWAC.Communication;
        this._connectionObj = null;
        this._onInterfaceActivated = new this.SWAC.Eventing.Publisher('onInterfaceActivated');
        this._onReady = new this.SWAC.Eventing.Publisher('onReady');
        this._onRemove = new this.SWAC.Eventing.Publisher('onRemove');
        this._onVisible = new this.SWAC.Eventing.Publisher('onVisible');
        this._onPosition = new this.SWAC.Eventing.Publisher('onPosition');
        this._onCleanUp = new this.SWAC.Eventing.Publisher('onCleanUp');
        this._onConnectionReady = new this.SWAC.Eventing.Publisher('onConnectionReady');
        this._onDisconnected = new this.SWAC.Eventing.Publisher('onDisconnected');
        this._fullname = this.SWAC._internal.Utils.getFullName(); // for non shared worker components
        this._exposeCalled = false;
        this._eventsObj = {};
        // this is the DPC accessor the hub is working on. (Won't result in forwarding towards container, avoiding loop)
        this._privateDpc = null;
        this._rootNode = null;
        this._publicNode = null;
        this._id = this.SWAC.Guid.generate();
        this._workerHub = null;
        this._activeInterfaces = [];
        this._containerServices = [];
        this._servicesOptions = {};
        // list of event requested by the parent when the component is a mixed one
        this._requestedEvents = [];
        this._cachedServices = {};
        this._cachedEventPublisher = {};
        this._authentication = new this.SWAC.Authentication(this.SWAC, null);
        this._finalFn = null;
        this.Extensions = {};
        this.fullname = '';
        this.dpc = null;
        this.status = null;
        this.onCleanUp = null;
        this.onInterfaceActivated = null;
        this.onPosition = null;
        this.onRemove = null;
        this.onVisible = null;
        this.onConnectionReady = null;
        this.onDisconnected = null;
        /**
        * Fired whenever Hub is ready and fully operational
        *
        * @event onReady
        */
        this.onReady = this._onReady.event; // After Hub is fully established (e.g. DPCs bound) -> necessary especially for headless components
        this._handler = (eventName, inf) => {
            return (event) => {
                if (inf && (this._activeInterfaces.indexOf(inf) < 0)) {
                    this.SWAC.Logging.log('Interface not yet active', this.SWAC.Logging.Level.Internal);
                    return;
                }
                this._communicationObj._internal.fire(null, eventName, event, inf);
            };
        };
        this._bind = () => {
            var _defer = new this.SWAC.Defer(), def = this._innerComponent.dpc, // dpc-property is used by convention
            structure, element, i = 0, flags, _bootObj = this.SWAC._internal.Utils.getBootObj();
            var logMessage = '';
            this._privateDpc.root.add('private', this.SWAC.DPC.Permissions.Read);
            this._publicNode = new this.SWAC.DPC.Node(this._rootNode, this._id, this.SWAC.DPC.Permissions.Read | this.SWAC.DPC.Permissions.Write | this.SWAC.DPC._internal.Flags.Stub, 'public');
            if (_bootObj && _bootObj._internal && _bootObj._internal.containerInfo && _bootObj._internal.containerInfo.details &&
                typeof _bootObj._internal.containerInfo.details.addDpcValues === 'boolean') {
                this._publicNode.addDpcValues = _bootObj._internal.containerInfo.details.addDpcValues;
            }
            else {
                this._publicNode.addDpcValues = false;
            }
            if (this._componentFlavor.indexOf('sharedworker') === -1) { // not available in Shared Worker main Hub
                this.dpc = this._rootNode.open('public').access(this._id);
                this.status = this._rootNode.open('private').access();
            }
            if (def) {
                structure = def.structure;
                if (structure && Array.isArray(structure)) { // Initial structure is optional
                    for (i = 0; i < structure.length; i++) {
                        element = structure[i];
                        if (this._checkDpcStructure(element)) {
                            flags = this.SWAC.DPC.Permissions.Read | this.SWAC.DPC.Permissions.Write;
                            if (typeof element.flags === 'string') {
                                if (element.flags.toLowerCase() === 'none') {
                                    flags = this.SWAC.DPC.Permissions.None;
                                }
                                else if ((element.flags.toLowerCase().indexOf('rw') === -1) && (element.flags.toLowerCase().indexOf('wr') === -1)) {
                                    if (element.flags.toLowerCase().indexOf('r') !== -1) {
                                        flags = this.SWAC.DPC.Permissions.Read;
                                    }
                                    if (element.flags.toLowerCase().indexOf('w') !== -1) {
                                        flags = this.SWAC.DPC.Permissions.Write;
                                    }
                                }
                            }
                            try {
                                if (element.value !== undefined) {
                                    // Create a data node
                                    this._privateDpc.root.open('public').set(element.key, element.value, element.type, flags);
                                }
                                else {
                                    // Create a node
                                    this._privateDpc.root.open('public').add(element.key, flags);
                                }
                            }
                            catch (e) {
                                if (_bootObj._internal && _bootObj._internal.containerInfo) {
                                    logMessage = ' for ' + _bootObj._internal.containerInfo.name + ' component';
                                    _bootObj = null;
                                }
                                this.SWAC.Logging.log('Unable to create ' + element.key + ' DPC' + logMessage + ': ' + e.message, this.SWAC.Logging.Level.External);
                            }
                        }
                        else {
                            this.SWAC.Logging.log('Invalid item in DPC structure', this.SWAC.Logging.Level.External);
                        }
                    }
                }
                else {
                    this.SWAC.Logging.log('Invalid DPC structure', this.SWAC.Logging.Level.External);
                }
            }
            // internal DCP for dirtyStatus
            this._privateDpc.root.open('private').set('isDirty', false, 'boolean', this.SWAC.DPC.Permissions.Read | this.SWAC.DPC.Permissions.Write);
            // designMode support
            if (_bootObj && _bootObj._internal && _bootObj._internal.containerInfo && _bootObj._internal.containerInfo.details &&
                typeof _bootObj._internal.containerInfo.details.designMode === 'boolean') {
                this._privateDpc.root.open('private').set('isDesignMode', _bootObj._internal.containerInfo.details.designMode, 'boolean', this.SWAC.DPC.Permissions.Read);
            }
            else {
                this._privateDpc.root.open('private').set('isDesignMode', false, 'boolean', this.SWAC.DPC.Permissions.Read);
            }
            // language support
            if (_bootObj && _bootObj._internal && _bootObj._internal.containerInfo && _bootObj._internal.containerInfo.details &&
                typeof _bootObj._internal.containerInfo.details.language === 'string') {
                this._privateDpc.root.open('private').set('language', _bootObj._internal.containerInfo.details.language, 'string', this.SWAC.DPC.Permissions.Read);
            }
            else {
                this._privateDpc.root.open('private').set('language', navigator.language, 'string', this.SWAC.DPC.Permissions.Read);
            }
            _bootObj = null;
            // Extensions DPCs for loading report
            this._privateDpc.root.open('private').add('extensions');
            if (Object.keys(this.SWAC.Hub.instance.Extensions).length > 0) {
                for (var ext in this.SWAC.Hub.instance.Extensions) {
                    if (this.SWAC.Hub.instance.Extensions.hasOwnProperty(ext)) {
                        this._privateDpc.root.open('private.extensions').set(ext, false, 'boolean', this.SWAC.DPC.Permissions.Read);
                    }
                }
            }
            // Deregister event listener
            this._privateDpc.root.onAdded.unsubscribe(this._privateDpc.addHandler);
            this._privateDpc.root.onRemoved.unsubscribe(this._privateDpc.remHandler);
            this._privateDpc.root.onValueChanged.unsubscribe(this._privateDpc.setHandler);
            if (def) {
                if (typeof def.bind === 'function') {
                    if (this._componentFlavor.indexOf('sharedworker') === 0) { // bind not allowed in Shared Worker
                        this._internal.first = false;
                        _defer.reject(new this.SWAC.Reason(17015));
                        return _defer.promise;
                    }
                    def.bind(this._privateDpc.root.open('public'));
                }
            }
            _defer.fulfill();
            return _defer.promise;
        };
        this._createForwarder = () => {
            return (key, type, content) => {
                if (type === 'addQueue') {
                    if (this['transaction']) {
                        this['transaction']._internal.addInQueue(key, content);
                    }
                }
                else if (type === 'add' || type === 'set' || type === 'remove') {
                    if (content.flags !== this.SWAC.DPC._internal.Flags.Stub) { // Stub + 0 (permission.None) -> node is not created proxy side
                        if (this['transaction'] && (this['transaction'].getId() !== null)) {
                            content.transactionId = this._publicNode.transactionId;
                            content.transactionState = this._publicNode.transactionState;
                        }
                        this._communicationObj._internal.dpcChanged(null, key, type, content); // null addresses the container
                    }
                }
            };
        };
        this._createDpcHandler = (type) => {
            return (event) => {
                // Convert pre-bind events to Forwarder messages
                var handler = this._createForwarder();
                if (type === 'onAdded') {
                    // add
                    if (event.data.node === 'node') {
                        handler(event.data.key, 'add', { isEvent: true, flags: event.data.flags });
                    }
                    else {
                        this.SWAC.Logging.log('createDpcHandler onAdded key = ' + event.data.key, this.SWAC.Logging.Level.Internal);
                        handler(event.data.key, 'set', { isEvent: true, flags: event.data.flags });
                    }
                    // set
                }
                else if (type === 'onRemoved') {
                    // remove
                    handler(event.data.key, 'remove', { isEvent: true });
                }
                else if (type === 'onValueChanged') {
                    this.SWAC.Logging.log('createDpcHandler onValueChanged key = ' + event.data.key, this.SWAC.Logging.Level.Internal);
                }
            };
        };
        this._show = (visible) => {
            this._onVisible.notify({ visible: visible });
        };
        this._removeFromRequestedEventList = (event) => {
            var i;
            for (i = this._requestedEvents.length - 1; i >= 0; i--) {
                if (this._requestedEvents[i] === event) {
                    this._requestedEvents.splice(i, 1);
                }
            }
        };
        this._eventCallback = (eventArgs) => {
            var safeEventArgs = {}, property;
            // safe copy of event arguments for postMessage
            for (property in eventArgs) {
                if (typeof eventArgs[property] !== 'object') {
                    safeEventArgs[property] = eventArgs[property];
                }
            }
            property = null;
            this.SWAC.Communication._internal.call(null, 'manageEvent', [safeEventArgs]);
            safeEventArgs = null;
        };
        this._onComponentReady = (arg) => {
            if (this._requestedEvents.length > 0) {
                this.SWAC.Container._internal.getCmpList({ name: arg.data.name }).onMouseEvents.subscribe(null, this._requestedEvents, true);
            }
        };
        this._enableComponentEvent = (eventName, level) => {
            var componentList = null, componentObj = null, evt = null, i, j, arrayEventName, eventToRegister;
            // array copy to always work with an array parameter
            if (Array.isArray(eventName)) {
                arrayEventName = eventName;
            }
            else {
                arrayEventName = [eventName];
            }
            // all requested events are attached to the component
            for (i = 0; i < arrayEventName.length; i++) {
                window.addEventListener(arrayEventName[i], this._eventCallback, true);
            }
            // in case of mixed component check if a propagation is needed
            if (this.SWAC.Container && (level === '_nested')) {
                componentList = this.SWAC.Container._internal.getCmpList();
                if (componentList.length > 0) {
                    // cycle every child component
                    for (i = 0; i < componentList.length; i++) {
                        eventToRegister = [];
                        componentObj = componentList[i];
                        // cycle every requested event
                        for (j = 0; j < arrayEventName.length; j++) {
                            // get the event details record
                            evt = componentObj._internal.getRegisteredEvent(arrayEventName[j]);
                            if (evt !== null) {
                                // event already present, it now became an inherited event
                                evt.inherited = true;
                            }
                            else {
                                // event never requested, added to register list
                                eventToRegister.push(arrayEventName[j]);
                            }
                        }
                        evt = null;
                        // single subscribe call with register list
                        if (eventToRegister.length > 0) {
                            componentObj.onMouseEvents.subscribe(null, eventToRegister, true);
                        }
                    }
                    componentObj = null;
                }
                // create component onReady callback only the first time to avoid multiple callback
                if (this._requestedEvents.length === 0) {
                    this.SWAC.Container.onReady.subscribe(this._onComponentReady);
                }
                // event list added to _requestedEvents array
                for (i = 0; i < arrayEventName.length; i++) {
                    this._requestedEvents.push(arrayEventName[i]);
                }
                componentList = null;
            }
        };
        this._disableComponentEvent = (eventName, level) => {
            var componentList = null, componentObj = null, evt = null, i, j, arrayEventName, eventToUnregister;
            // array copy to always work with an array parameter
            if (Array.isArray(eventName)) {
                arrayEventName = eventName;
            }
            else {
                arrayEventName = [eventName];
            }
            // all specified events are detached from the component
            for (i = 0; i < arrayEventName.length; i++) {
                window.removeEventListener(arrayEventName[i], this._eventCallback, true);
            }
            // in case of mixed component check if a propagation is needed
            if (this.SWAC.Container && (level === '_nested')) {
                componentList = this.SWAC.Container._internal.getCmpList();
                if (componentList.length > 0) {
                    // cycle every child component
                    for (i = 0; i < componentList.length; i++) {
                        eventToUnregister = [];
                        componentObj = componentList[i];
                        // cycle every requested event
                        for (j = 0; j < arrayEventName.length; j++) {
                            // get the event details record
                            evt = componentObj._internal.getRegisteredEvent(arrayEventName[j]);
                            if (evt !== null) {
                                // event already present, it is no longer an inherited event
                                if (evt.inherited) {
                                    evt.inherited = false;
                                }
                                // event with one or more callback, it needs to be registered
                                if (evt.callback.length === 0) {
                                    eventToUnregister.push(arrayEventName[j]);
                                }
                            }
                            evt = null;
                        }
                        // single unsubscribe call with unregister list
                        if (eventToUnregister.length > 0) {
                            componentObj.onMouseEvents.unsubscribe(null, eventToUnregister);
                        }
                        componentObj = null;
                    }
                }
                // events removed from _requestedEvents array
                for (i = 0; i < arrayEventName.length; i++) {
                    this._removeFromRequestedEventList(arrayEventName[i]);
                }
                // component onReady callback removed if no more events are requested
                if (this._requestedEvents.length === 0) {
                    this.SWAC.Container.onReady.unsubscribe(this._onComponentReady);
                }
                componentList = null;
            }
        };
        this._setPrivateDPC = (name, value) => {
            this._privateDpc.root.open('private').set(name, value);
        };
        this._setTransactionId = (value) => {
            this._publicNode.transactionId = value;
            if (value === null) {
                delete this._publicNode.transactionState;
            }
        };
        this._setTransactionState = (value) => {
            this._publicNode.transactionState = value;
        };
        this._setDpcOnTransaction = (dpc) => {
            return new Promise((resolve) => {
                let beginSetPromise = null;
                let _dpc = this._privateDpc.root.open('public.' + dpc.key);
                if (_dpc) {
                    beginSetPromise = _dpc.beginSet(dpc.value, false, dpc.path);
                }
                else {
                    beginSetPromise = this._privateDpc.root.open('public').beginSet(dpc.key, dpc.value, dpc.type, dpc.flags);
                }
                beginSetPromise.then((value) => {
                    resolve({ key: dpc.key, result: value });
                }, (reason) => {
                    resolve({ key: dpc.key, result: { error: new this.SWAC.Reason(reason.reasonCode) } });
                });
            });
        };
        this._dpcSetBulk = (dpcObjList, id) => {
            return this['transaction']._internal.dpcSetBulk(dpcObjList, id);
        };
        this._getPublicNode = () => {
            return this._publicNode;
        };
        this._manageExtensions = (hub, shared) => {
            var _defer = new this.SWAC.Defer();
            if (hub.Extensions && Object.keys(hub.Extensions).length > 0) {
                var next = (keys, cursor) => {
                    var result, proceed = (returnValue) => {
                        let getName = (name) => {
                            let retVal = '';
                            if (SWAC_Hub.prototype._internal && SWAC_Hub.prototype._internal.extensionList) {
                                if (SWAC_Hub.prototype._internal.extensionList[name]) {
                                    // no alias in use
                                    retVal = name;
                                }
                                else {
                                    // get the name from the alias if it is present
                                    let ext;
                                    for (ext in SWAC_Hub.prototype._internal.extensionList) {
                                        if (SWAC_Hub.prototype._internal.extensionList.hasOwnProperty(ext)) {
                                            if (SWAC_Hub.prototype._internal.extensionList[ext].alias === name) {
                                                retVal = ext;
                                                break;
                                            }
                                        }
                                    }
                                }
                            }
                            return retVal;
                        };
                        let extensionName = getName(keys[cursor]);
                        if (extensionName !== '') {
                            SWAC_Hub.prototype._internal.extensionList[extensionName].callback = returnValue;
                        }
                        hub.Extensions[keys[cursor]] = returnValue;
                        if (!shared) {
                            this._privateDpc.root.open('private.extensions').set(keys[cursor], true);
                        }
                        next(keys, ++cursor);
                    }, failed = (reason) => {
                        if (typeof this.SWAC._internal.Utils.getBootObj().Extensions !== 'undefined') {
                            _defer.reject(reason);
                        }
                        else {
                            delete hub.Extensions[keys[cursor]];
                            next(keys, ++cursor);
                        }
                    };
                    if (cursor < keys.length) {
                        if (typeof hub.Extensions[keys[cursor]] === 'function') {
                            let fn = hub.Extensions[keys[cursor]].bind({ SWAC: this.SWAC });
                            result = fn(hub);
                            if (typeof result === 'object') {
                                if (result.then) {
                                    result.then(function (value) {
                                        proceed(value);
                                    }, failed);
                                }
                                else {
                                    proceed(result);
                                }
                            }
                            else {
                                failed(new this.SWAC.Reason(19000, keys[cursor]));
                            }
                        }
                        else {
                            if (this._internal.first) {
                                failed(new this.SWAC.Reason(19000, keys[cursor]));
                            }
                            else {
                                proceed(hub.Extensions[keys[cursor]]);
                            }
                        }
                    }
                    else {
                        hub.Extensions = this.Extensions;
                        if (shared) {
                            this.Extensions = {};
                        }
                        _defer.fulfill();
                    }
                };
                next(Object.keys(hub.Extensions), 0);
            }
            else {
                hub.Extensions = {};
                _defer.fulfill();
            }
            return _defer.promise;
        };
        this._ready = (services, servicesInfo) => {
            var _defer = new this.SWAC.Defer(), finalRetVal = null, localHub = this.SWAC.Hub.instance, _bootObj = this.SWAC._internal.Utils.getBootObj();
            var i = 0;
            if (typeof servicesInfo === 'object') {
                this._containerServices = Object.getOwnPropertyNames(servicesInfo);
                this._servicesOptions = servicesInfo;
            }
            else {
                this._containerServices = services;
                for (i = 0; i < this._containerServices.length; i++) {
                    this._servicesOptions[this._containerServices[i]] = { delegable: false };
                }
            }
            _defer.promise.then(() => {
                localHub = null;
                this._onReady.notify({});
            }, (reason) => {
                localHub = null;
                this.SWAC.Logging.log('HUB _ready defer rejected reason: ' + reason, this.SWAC.Logging.Level.Internal);
            });
            if (_bootObj && _bootObj._internal.SWConList && (_bootObj._internal.SWConList.length > 0) && !this._internal.first) {
                localHub = this;
            }
            if (_bootObj && _bootObj._internal.SWConList && (_bootObj._internal.SWConList.length > 0) && this._internal.first) {
                if (this._finalFn) {
                    finalRetVal = this._finalFn();
                    if (finalRetVal && finalRetVal.then) {
                        finalRetVal.then(function () {
                            _defer.fulfill();
                        }, function (reason) {
                            _defer.reject(reason);
                        });
                    }
                    else {
                        _defer.fulfill();
                    }
                }
                else {
                    _defer.fulfill();
                }
            }
            else {
                this._manageExtensions((this._workerHub !== null) ? this._workerHub : localHub).then(() => {
                    if (this._finalFn) {
                        finalRetVal = this._finalFn();
                        if (finalRetVal && finalRetVal.then) {
                            finalRetVal.then(function () {
                                _defer.fulfill();
                            }, function (reason) {
                                _defer.reject(reason);
                            });
                        }
                        else {
                            _defer.fulfill();
                        }
                    }
                    else {
                        _defer.fulfill();
                    }
                }, (reason) => {
                    _defer.reject(reason);
                });
            }
            _bootObj = null;
            return _defer.promise;
        };
        this._position = (left, top, width, height) => {
            this._onPosition.notify({ left: left, top: top, width: width, height: height });
        };
        this._remove = (reason) => {
            var def = new this.SWAC.Defer();
            var callbacksNum = this._onRemove.notify({ reason: reason, defer: def });
            if (!callbacksNum) {
                def.fulfill();
            }
            def.promise.noProlong = true;
            return def.promise;
        };
        this._call = (method, args, inf) => {
            var context = (typeof inf === 'string') ? this._innerComponent.interfaces[inf] : this._innerComponent;
            return context[method].apply(context, args);
        };
        this._dpcChanged = (key, type, content) => {
            if (type === 'remove') {
                this._privateDpc.root.remove(key);
            }
            else if (type === 'add') {
                this._privateDpc.root.add(key, content.flags);
            }
            else if (type === 'set') {
                var oldState = this._publicNode.transactionState;
                if (typeof content.goFromContainer !== 'undefined') {
                    this._publicNode.transactionState = 'forceSet';
                }
                this._privateDpc.root.set(key, content.value, content.type, content.flags, false);
                this._publicNode.transactionState = oldState;
            }
        };
        this._dpcGet = (key) => {
            return this._privateDpc.root.get(key);
        };
        this._dpcSet = (key, type, content) => {
            var oldState = this._publicNode.transactionState;
            if (typeof content.goFromContainer !== 'undefined') {
                this._publicNode.transactionState = 'forceSet';
            }
            return this._privateDpc.root.beginSet(key, content.value, content.type, content.flags).then((value) => {
                if (!value.modified) {
                    delete value.data; // communication optimization
                }
                this._publicNode.transactionState = oldState;
                return value;
            }, (reason) => {
                this._publicNode.transactionState = oldState;
                throw reason;
            });
        };
        this._dpcMerge = (key, type, content) => {
            return this._privateDpc.root.open(key).beginMerge(content.value, content.path, true, content.mergeOptions).then(function (value) {
                return value;
            }, function (reason) {
                throw reason;
            });
        };
        this._exposer = (expose, interfaceName) => {
            var property, eventName, eventCounter, dummyEvent, api = {}, events = [];
            for (property in expose) {
                if (expose.hasOwnProperty(property)) {
                    // Manage events property (v 1.5.0)
                    if (property === 'events' && (Object.prototype.toString.call(expose[property]) === '[object Array]')) {
                        for (eventCounter = 0; eventCounter < expose[property].length; eventCounter++) {
                            eventName = expose.events[eventCounter];
                            if (events.indexOf(eventName) === -1) {
                                dummyEvent = (() => {
                                    var _theEventPublisher = new this.SWAC.Eventing.Publisher(eventName);
                                    _theEventPublisher.event.fire = (data) => {
                                        _theEventPublisher.notify(data);
                                    };
                                    return _theEventPublisher.event;
                                })();
                                dummyEvent.subscribe(this._handler(eventName, interfaceName));
                                this._eventsObj[interfaceName ? interfaceName + '.' + eventName : eventName] = dummyEvent;
                                events.push(eventName);
                            }
                        }
                    }
                    else {
                        // Parse available Methods
                        if (typeof expose[property] === 'function') {
                            api[property] = this.SWAC._internal.Utils.estractParameters(expose[property]);
                        }
                        // Parse available Events
                        else if ((typeof expose[property] === 'object') &&
                            (expose[property].subscribe) &&
                            (expose[property].subscribe.length === 1)) {
                            if (events.indexOf(property) === -1) {
                                // Subscribe to event and let handler call aproporate call towards container
                                expose[property].subscribe(this._handler(property, interfaceName));
                                events.push(property);
                            }
                        }
                    }
                }
            }
            return {
                api: api,
                events: events
            };
        };
        this._cloneService = (otherHub) => {
            this._containerServices = otherHub._internal.services.list();
        };
        this._fireOnConnectionReady = (theHub) => {
            this._onConnectionReady.notify(theHub);
        };
        /**
         * Asynchronously exposition of the SWAC Component
         *
         * @method beginExpose
         * @return {Object} a defer.promise object
         */
        this.beginExpose = (final) => {
            var _defer = new this.SWAC.Defer(), errorMessage = '', remHandler = {}, addHandler = {}, setHandler = {}, flags = this.SWAC.DPC._internal.Flags.Stub | this.SWAC.DPC.Permissions.Read | this.SWAC.DPC.Permissions.Write, hasPublicDpc, interfaces, fakeHub = null, expObj = null, connObj = this._connectionObj, _bootObj = this.SWAC._internal.Utils.getBootObj();
            if (this._exposeCalled) {
                this.SWAC.Logging.log('Warning: Expose already called', this.SWAC.Logging.Level.External);
                _defer.reject(new this.SWAC.Reason(19002));
                return _defer.promise;
            }
            if (connObj) {
                if (typeof this._innerComponent === 'function' || this._internal.first) {
                    var _deferHub = new this.SWAC.Defer();
                    _deferHub.promise.catch((reason) => {
                        if (reason.reasonCode && (reason.reasonCode === 17015)) { // Bind function is not supported in Shared Worker
                            setTimeout(() => {
                                throw new this.SWAC.Exception(3011);
                            }, 0);
                        }
                    });
                    fakeHub = new this.SWAC.WorkerHub(_deferHub, this, true);
                    _bootObj._internal.manageConnections(_deferHub, fakeHub);
                    _bootObj = null;
                    if (typeof this._innerComponent === 'function') {
                        fakeHub.fullname = JSON.stringify(connObj.fullname);
                        this._innerComponent = this._innerComponent(fakeHub);
                    }
                    _defer.promise.then(() => {
                        var localHub = new this.SWAC.Hub(this._innerComponent, connObj);
                        localHub.fullname = JSON.stringify(connObj.fullname);
                        localHub._internal.exposer();
                        localHub._internal.cloneService(this);
                        fakeHub.services = localHub._internal.services;
                        this._manageExtensions(fakeHub, true).then(() => {
                            this.SWAC.Communication._internal.deactivate();
                            _deferHub.fulfill(localHub);
                            fakeHub = null;
                            localHub = null;
                        }, (reason) => {
                            _deferHub.reject(reason);
                            fakeHub = null;
                            localHub = null;
                        });
                    }, function (reason) {
                        _deferHub.reject(reason);
                    });
                }
            }
            else if (typeof (this._innerComponent) !== 'object') {
                errorMessage = 'Component must be a javascript object';
                this.SWAC.Logging.log('Warning: ' + errorMessage, this.SWAC.Logging.Level.External);
                _defer.reject(new this.SWAC.Reason(19001));
                this.SWAC.Hub.instance.close(errorMessage);
                return _defer.promise;
            }
            this._exposeCalled = true;
            hasPublicDpc = (this._innerComponent.dpc) ? true : false;
            interfaces = this._innerComponent.interfaces ? Object.getOwnPropertyNames(this._innerComponent.interfaces) : [];
            expObj = this._exposer(this._innerComponent);
            // DPC always created (isDirty dataNode always present)
            {
                // Create local DPC on hub.
                this._rootNode = new this.SWAC.DPC.Node(this._createForwarder(), this._id, flags, null);
                remHandler = this._createDpcHandler('onRemoved');
                addHandler = this._createDpcHandler('onAdded');
                setHandler = this._createDpcHandler('onValueChanged');
                this._privateDpc = {};
                this._privateDpc.root = this._rootNode.access(this._id);
                this._privateDpc.remHandler = remHandler;
                this._privateDpc.root.onRemoved.subscribe(remHandler);
                this._privateDpc.addHandler = addHandler;
                this._privateDpc.root.onAdded.subscribe(addHandler);
                this._privateDpc.setHandler = setHandler;
                this._privateDpc.root.onValueChanged.subscribe(setHandler);
            }
            if (final && typeof final === 'function') {
                this._finalFn = final;
            }
            // Expose data (register hub for communication and tell container about interface)
            this._communicationObj._internal.beginCall(null, null, 'beginExpose', [expObj.api, expObj.events, hasPublicDpc, interfaces, this.SWAC.version], true).then((value) => {
                _defer.fulfill(value);
            }, (reason) => {
                this.SWAC.Logging.log('Component beginExpose failed. ' + reason.message, this.SWAC.Logging.Level.Internal);
                _defer.reject(reason);
                this.close(reason);
            });
            return _defer.promise;
        };
        this._beginRequestInterface = (name) => {
            var interfaces = this._innerComponent.interfaces ? Object.getOwnPropertyNames(this._innerComponent.interfaces) : [], res = null, expObj = null;
            if (interfaces.indexOf(name) >= 0) {
                expObj = this._exposer(this._innerComponent.interfaces[name], name);
                res = { name: name, api: expObj.api, events: expObj.events };
            }
            return res;
        };
        this._isInterfaceActivated = (name) => {
            if (this._activeInterfaces.indexOf(name) < 0) {
                return false;
            }
            return true;
        };
        this._interfaceReady = (name) => {
            if (this._activeInterfaces.indexOf(name) < 0) { // Only fire event if interface was not activated before.
                this._activeInterfaces.push(name);
                this._onInterfaceActivated.notify(name);
            }
        };
        /**
         * Asynchronously method for closing the hub
         *
         * @method close
         * @param {Object} reason reason of closure
         */
        this.close = (reason) => {
            this._communicationObj._internal.call(null, 'close', [reason]); // fire&forget, otherwise component might be removed before this function ends.
        };
        this._tlsMessage = (message) => {
            this._authentication._internal.receiveMessage(message);
        };
        this._beginAuthenticationHandshake = (tlsHandler, tlsMessage, timeout) => {
            return this._authentication._internal.beginHandshake(tlsHandler, tlsMessage, timeout);
        };
        this._cleanUp = () => {
            var defer = new this.SWAC.Defer();
            var callbacksNum = this._onCleanUp.notify({ defer: defer });
            if (!callbacksNum) {
                defer.fulfill();
            }
            return defer.promise;
        };
        this._list = (options) => {
            var propName = '', srvList = [], filterOK = true, i = 0, serviceName;
            if (typeof options !== 'object') {
                return this._containerServices;
            }
            else {
                for (i = 0; i < this._containerServices.length; i++) {
                    serviceName = this._containerServices[i];
                    filterOK = true;
                    for (propName in options) {
                        if (options.hasOwnProperty(propName)) {
                            if (typeof this._servicesOptions[serviceName][propName] !== 'undefined') {
                                filterOK = filterOK && (this._servicesOptions[serviceName][propName] === options[propName]);
                            }
                            else {
                                filterOK = false;
                            }
                            if (!filterOK) {
                                break;
                            }
                        }
                    }
                    if (filterOK) {
                        srvList.push(serviceName);
                    }
                }
                return srvList;
            }
        };
        this._getInfo = (serviceName) => {
            return this._servicesOptions.hasOwnProperty(serviceName) ? this._servicesOptions[serviceName] : { delegable: false };
        };
        this._has = (serviceName) => {
            return (this._containerServices.indexOf(serviceName) >= 0);
        };
        this._beginCallService = (method, args, service, serviceProvider) => {
            return this._communicationObj._internal.beginCall(null, this.SWAC.Config.TimeOuts.Proxy.Functions, 'callService', [method, args, service], undefined, undefined, serviceProvider).then(function (value) { return value; }, function (reason) { throw reason; });
        };
        this._exposeService = (name, api, events, serviceProvider) => {
            var inf = {}, method, args, fn, i = 0, event, evPub;
            if (!this._cachedServices[name]) {
                // Methods
                for (method in api) {
                    if (api.hasOwnProperty(method)) {
                        args = api[method].join(', ');
                        fn = 'return function (' + args + ') { var myargs = Array.prototype.slice.call(arguments, 0); var args = ["' + method + '", myargs, "' + name + '",' + JSON.stringify(serviceProvider) + ' ];  return fn.apply( ctx, args ); };';
                        inf[method] = (new Function('ctx', 'fn', fn))(this, this._beginCallService);
                    }
                }
                // EVENTS
                for (i = 0; i < events.length; i++) {
                    event = events[i];
                    evPub = new this.SWAC.Eventing.Publisher(event);
                    this._cachedEventPublisher[name] = this._cachedEventPublisher[name] || {};
                    this._cachedEventPublisher[name][event] = evPub;
                    inf[event] = evPub.event;
                }
                this._cachedServices[name] = inf;
            }
        };
        this._beginGet = (serviceName) => {
            var defer = new this.SWAC.Defer(), inf = {}, asyncCall = false, bootObj = this.SWAC._internal.Utils.getBootObj(), options;
            if (bootObj === null) {
                defer.reject(new this.SWAC.Reason(17005));
                return defer.promise;
            }
            if (typeof bootObj._internal !== 'undefined') {
                if (this.SWAC._internal.Utils.checkVersion(bootObj._internal.containerInfo.containerVersion, '1.4.0') >= 0) {
                    asyncCall = true;
                }
            }
            if (this._cachedServices[serviceName]) {
                defer.fulfill(this._cachedServices[serviceName]);
            }
            else if (this._has(serviceName)) {
                options = this._getInfo(serviceName);
                return this._communicationObj._internal.beginCall(null, this.SWAC.Config.TimeOuts.Internal, 'beginRequestService', [serviceName], asyncCall, undefined, options.provider).then((value) => {
                    inf = value;
                    if (inf) {
                        this._exposeService(inf.name, inf.api, inf.events, inf.provider);
                        return this._cachedServices[serviceName];
                    }
                    else {
                        throw (new this.SWAC.Reason(12001));
                    }
                }, function (reason) {
                    throw reason;
                });
            }
            else {
                defer.reject(new this.SWAC.Reason(12001));
            }
            return defer.promise;
        };
        this._services = {
            list: this._list,
            beginGet: this._beginGet,
            getInfo: this._getInfo,
            has: this._has
        };
        this._fireEvent = (evtname, evtobject, service) => {
            if (this._cachedEventPublisher[service] && this._cachedEventPublisher[service][evtname]) {
                this._cachedEventPublisher[service][evtname].notify(evtobject.data);
            }
        };
        this._getDomain = () => {
            return this._authentication.getDomain();
        };
        this._setDomain = (domain) => {
            this._authentication._internal.setDomain(domain);
        };
        /**
        * Fire an event by name
        *
        * @method fire
        * @param {String} eventName name of the event.
        * @param {Object} eventData object of the event.
        */
        this.fire = (eventName, eventData) => {
            if (this._eventsObj.hasOwnProperty(eventName)) {
                this._eventsObj[eventName].fire(eventData);
            }
        };
        this._setHub = (hub) => {
            this._workerHub = hub;
        };
        this._setInnerComponent = (instance) => {
            this._innerComponent = instance;
        };
        this._internal = {
            original: null,
            setInnerComponent: this._setInnerComponent,
            setHub: this._setHub,
            communication: () => { return this._communicationObj; },
            first: false,
            exposer: () => { this._exposer(this._innerComponent); },
            cloneService: this._cloneService,
            fireOnConnectionReady: this._fireOnConnectionReady,
            bind: this._bind,
            remove: this._remove,
            ready: this._ready,
            show: this._show,
            enableComponentEvent: this._enableComponentEvent,
            disableComponentEvent: this._disableComponentEvent,
            position: this._position,
            call: this._call,
            fire: this._fireEvent,
            dpcChanged: this._dpcChanged,
            dpcGet: this._dpcGet,
            dpcSet: this._dpcSet,
            dpcSetBulk: this._dpcSetBulk,
            dpcMerge: this._dpcMerge,
            tlsMessage: this._tlsMessage,
            cleanUp: this._cleanUp,
            beginRequestInterface: this._beginRequestInterface,
            interfaceReady: this._interfaceReady,
            setDomain: this._setDomain,
            setPrivateDPC: this._setPrivateDPC,
            setTransactionId: this._setTransactionId,
            setTransactionState: this._setTransactionState,
            getPublicNode: this._getPublicNode,
            setDpcOnTransaction: this._setDpcOnTransaction,
            services: this._services,
            onRemove: this._onRemove.event,
            onInterfaceActivated: this._onInterfaceActivated.event,
            isInterfaceActivated: this._isInterfaceActivated
        };
        if (SWAC_Hub.prototype.Extensions) {
            this.Extensions = SWAC_Hub.prototype.Extensions;
        }
        this._innerComponent = original;
        this.conObj = rest[0];
        if (this.conObj) {
            this._communicationObj = new SWAC_CommunicationClass(this.SWAC, this.conObj);
        }
        else if (typeof this.SWAC.Hub.instance === 'object') {
            // Only one instance of SWAC.Hub is allowed
            throw new this.SWAC.Exception(1000);
        }
        this._bootObj = this.SWAC._internal.Utils.getBootObj();
        this._componentFlavor = (this._bootObj &&
            this._bootObj._internal &&
            this._bootObj._internal.containerInfo &&
            this._bootObj._internal.containerInfo.details &&
            this._bootObj._internal.containerInfo.details.flavor) ? this._bootObj._internal.containerInfo.details.flavor : 'ui';
        if (this.conObj) {
            this._connectionObj = this.conObj;
        }
        else if (this._bootObj && this._bootObj._internal && this._bootObj._internal.SWConList && this._bootObj._internal.SWConList.length > 0) {
            this._connectionObj = this._bootObj._internal.SWConList[0];
            this._bootObj = null;
        }
        this._communicationObj._internal.associateHub(this);
        if ((this._componentFlavor.indexOf('webworker') === -1) && (this._componentFlavor.indexOf('sharedworker') === -1)) { // not available in Worker and Shared Worker main Hub
            /**
             * Manages the authentication handshake
             *
             * @method beginAuthenticationHandshake
             * @param {object} tlsHandler transport layer security handler
             * @param {string} tlsMessage transport layer security message
             * @param {object} timeout one or more components to create
             * @return {Object} a defer.promise object
             */
            this.beginAuthenticationHandshake = this._beginAuthenticationHandshake;
            this.getDomain = this._getDomain;
        }
        if (this._componentFlavor.indexOf('sharedworker') === 0) { // available in Shared Worker main Hub only
            /**
            * Fired whenever a Shared Worker is connected
            *
            * @event onConnectionReady
            */
            this.onConnectionReady = this._onConnectionReady.event;
            /**
            * Fired whenever a Shared worker component has been disconnected
            *
            * @event onDisconnected
            */
            this.onDisconnected = this._onDisconnected.event;
        }
        if (this._componentFlavor.indexOf('sharedworker') === -1) { // not available in Shared Worker main Hub
            /**
            * Returns if the specified interface is activated or not
            *
            * @method isInterfaceActivated
            * @param {String} name name of the interface
            * @return {Boolean} true if interface is activated otherwise false
            */
            this.isInterfaceActivated = this._isInterfaceActivated;
            /**
            * Services object
            *
            * @property services
            * @type Object
             */
            this.services = this._services;
            /**
            * Fired whenever an Interface is activated
            *
            * @event onInterfaceActivated
            */
            this.onInterfaceActivated = this._onInterfaceActivated.event;
            /**
            * Fired whenever the container wants to remove the component (triggered by container)
            *
            * @event onRemove
            */
            this.onRemove = this._onRemove.event;
            /**
            * Fired whenever a clean up is needed
            *
            * @event onCleanUp
            */
            this.onCleanUp = this._onCleanUp.event;
            /**
            * fullname property
            *
            * @property fullname
            * @type string
            */
            this.fullname = JSON.stringify(this._fullname);
            /**
            * Transaction object
            *
            * @property transaction
            * @type Object
            */
            this.transaction = new this.SWAC.DPC.Transaction(this.SWAC, this);
        }
        if (this._componentFlavor === 'ui') {
            /**
            * Fired whenever the component is shown or hidden (triggered by container)
            *
            * @event onVisible
            */
            this.onVisible = this._onVisible.event;
            /**
            * Fired whenever the component gets repositioned
            *
            * @event onPosition
            */
            this.onPosition = this._onPosition.event;
        }
        if (!this.SWAC.Hub.instance) {
            this._internal.first = true;
            this.SWAC.Hub.instance = this;
        }
        this._internal.original = original;
    }
    _checkDpcStructure(element) {
        var blnRetVal = false;
        if (typeof element === 'object') {
            if (typeof element.key === 'string') {
                blnRetVal = true;
            }
        }
        return blnRetVal;
    }
}

function SWAC_workerHubFactory(SWAC) {
    return class SWAC_WorkerHub {
        constructor(deferHub, localHub, first) {
            this._onDisconnected = new SWAC.Eventing.Publisher('onDisconnected');
            this._onReady = new SWAC.Eventing.Publisher('onReady');
            this._onInterfaceActivated = new SWAC.Eventing.Publisher('onInterfaceActivated');
            this.onInterfaceActivatedList = [];
            this.onInterfaceActivatedCbk = null;
            this.pingOn = false;
            this.counter = 0;
            this.checkTimer = 0;
            this.pingInterval = SWAC.Config.SharedWorker.LifeCyclePingFrequency;
            this.fullname = '';
            this.communicationObj = null;
            this.checkComponent = () => {
                if (this.connected && this.communicationObj) {
                    return this.communicationObj._internal.beginCall(null, SWAC.Config.TimeOuts.Internal, 'checkComponent', [], true).catch(() => {
                        this.communicationObj._internal.deactivate();
                        this.communicationObj = null;
                    });
                }
                else {
                    var defer = new SWAC.Defer();
                    defer.reject();
                    return defer.promise;
                }
            };
            this._stopCheck = () => {
                if (this.pingOn) {
                    clearTimeout(this.checkTimer);
                }
                this.pingOn = false;
            };
            this._startCheck = () => {
                this.pingOn = true;
                let checkComponent = () => {
                    this.checkComponent().then(() => {
                        if (this.pingOn) {
                            this.checkTimer = setTimeout(checkComponent, this.pingInterval);
                        }
                    }, () => {
                        this.connected = false;
                        this._onDisconnected.notify(new SWAC.Reason(20001));
                    });
                };
                this.checkTimer = setTimeout(checkComponent, this.pingInterval);
            };
            this.connected = true;
            this.fire = (evtName, body) => {
                return this._deferHub.promise.then(function (_hub) {
                    return _hub.fire(evtName, body);
                }, function () { });
            };
            this.close = (reason) => {
                return this._deferHub.promise.then((_hub) => {
                    this._stopCheck();
                    return _hub.close(reason);
                }, function () { });
            };
            this.onInterfaceActivated = this._onInterfaceActivated.event;
            this.Extensions = SWAC.Hub.prototype.Extensions;
            this._subscribe = (clbk) => {
                if (this.counter === 0) {
                    this._startCheck();
                }
                this.counter++;
                this._onDisconnected.event.subscribe(clbk);
            };
            this._unsubscribe = (clbk) => {
                this.counter--;
                if (this.counter === 0) {
                    this._stopCheck();
                }
                this._onDisconnected.event.unsubscribe(clbk);
            };
            this._deferHub = deferHub;
            this.onReady = localHub.onReady;
            this.onDisconnected = {
                subscribe: this._subscribe,
                unsubscribe: this._unsubscribe
            };
            this.isInterfaceActivated = localHub._internal.isInterfaceActivated;
            let onInterfaceActivatedCbk = (inf) => {
                this.onInterfaceActivatedList.push(inf);
            };
            if (first) {
                localHub._internal.onInterfaceActivated.subscribe(onInterfaceActivatedCbk);
            }
            deferHub.promise.then((_hub) => {
                this.fullname = _hub.fullname;
                this.communicationObj = _hub._internal.communication();
                localHub._internal.onInterfaceActivated.unsubscribe(onInterfaceActivatedCbk);
                this.onInterfaceActivatedCbk = null;
                _hub._internal.onInterfaceActivated.subscribe((inf) => {
                    this._onInterfaceActivated.notify(inf, true);
                });
                _hub._internal.onRemove.subscribe((reason) => {
                    this._stopCheck();
                    this.communicationObj._internal.deactivate();
                    this.communicationObj = null;
                    this.connected = false;
                    this._onDisconnected.notify(new SWAC.Reason(20000));
                    reason.data.defer.fulfill();
                });
                SWAC.Hub.prototype.Extensions = {};
                this.services = _hub._internal.services;
                if (first) {
                    delete _hub.fullname;
                    this._onReady.notify({});
                }
                SWAC.Hub.instance._internal.fireOnConnectionReady(this);
                if (first && (this.onInterfaceActivatedList.length > 0)) {
                    this.onInterfaceActivatedList.forEach((inf) => {
                        this._onInterfaceActivated.notify(inf);
                    });
                    this.onInterfaceActivatedList = [];
                }
            }, () => { });
            if (first) {
                this.onReady = this._onReady.event;
            }
        }
    };
}

class base_imports {
}
base_imports.SWAC_Exception = SWAC_Exception;
base_imports.SWAC_InvalidArgumentException = class SWAC_InvalidArgumentException extends SWAC_Exception {
};
base_imports.SWAC_AccessViolationException = class SWAC_AccessViolationException extends SWAC_Exception {
};
base_imports.SWAC_InternalException = class SWAC_InternalException extends SWAC_Exception {
};
base_imports.SWAC_InvalidOperationException = class SWAC_InvalidOperationException extends SWAC_Exception {
};
base_imports.SWAC_Guid = SWAC_Guid;
base_imports.SWAC_Defer = SWAC_Defer;
base_imports.SWAC_Flags = SWAC_Flags;
base_imports.SWAC_Permissions = SWAC_Permissions;
base_imports.SWAC_Logging = SWAC_Logging;
base_imports.SWAC_EventProxy = SWAC_EventProxy;
base_imports.SWAC_Publisher = SWAC_Publisher;
base_imports.SWAC_internalUtils = SWAC_internalUtils;
base_imports.SWAC_Reason = SWAC_Reason;
base_imports.SWAC_dpcDataFactory = SWAC_dpcDataFactory;
base_imports.SWAC_dpcNodeFactory = SWAC_dpcNodeFactory;
base_imports.SWAC_DPC_Transaction = SWAC_DPC_Transaction;
base_imports.SWAC_Authentication = SWAC_Authentication;
base_imports.SWAC_Config = SWAC_Config;
base_imports.SWAC_CommunicationClass = SWAC_CommunicationClass;
base_imports.SWAC_Hub = SWAC_Hub;
base_imports.SWAC_workerHubFactory = SWAC_workerHubFactory;
class SWAC_Base {
    constructor(initMode = true) {
        this._swacObjBase = null;
        //Authentication
        this.Authentication = null;
        //Communication
        this.Communication = null;
        this.version = '2.0.1';
        this.isContainer = true;
        this.initBase = () => {
            SWAC_Base._internal = {
                Utils: new base_imports.SWAC_internalUtils()
            };
            this._internal = SWAC_Base._internal;
            SWAC_Base.Config = new base_imports.SWAC_Config(this._swacObjBase.swacInstance);
            this.Config = SWAC_Base.Config;
            SWAC_Base.Logging = new base_imports.SWAC_Logging(this._swacObjBase.swacInstance);
            this.Logging = SWAC_Base.Logging;
            SWAC_Base.Reason = base_imports.SWAC_Reason;
            this.Reason = SWAC_Base.Reason;
            SWAC_Base.Defer = base_imports.SWAC_Defer;
            this.Defer = SWAC_Base.Defer;
            SWAC_Base.Exception = base_imports.SWAC_Exception;
            this.Exception = SWAC_Base.Exception;
            SWAC_Base.AccessViolationException = base_imports.SWAC_AccessViolationException;
            this.AccessViolationException = SWAC_Base.AccessViolationException;
            SWAC_Base.InvalidArgumentException = base_imports.SWAC_InvalidArgumentException;
            this.InvalidArgumentException = SWAC_Base.InvalidArgumentException;
            SWAC_Base.InternalException = base_imports.SWAC_InternalException;
            this.InternalException = SWAC_Base.InternalException;
            SWAC_Base.InvalidOperationException = base_imports.SWAC_InvalidOperationException;
            this.InvalidOperationException = SWAC_Base.InvalidOperationException;
            this.Eventing = {
                Publisher: base_imports.SWAC_Publisher,
                EventProxy: base_imports.SWAC_EventProxy
            };
            this.DPC = {
                Data: base_imports.SWAC_dpcDataFactory(this._swacObjBase.swacInstance),
                Node: base_imports.SWAC_dpcNodeFactory(this._swacObjBase.swacInstance),
                _internal: {
                    Flags: base_imports.SWAC_Flags
                },
                Permissions: base_imports.SWAC_Permissions,
                Transaction: base_imports.SWAC_DPC_Transaction
            };
            this.Authentication = base_imports.SWAC_Authentication;
            this.Communication = new base_imports.SWAC_CommunicationClass(this._swacObjBase.swacInstance);
            this.Hub = base_imports.SWAC_Hub;
            SWAC_Base.WorkerHub = base_imports.SWAC_workerHubFactory(this._swacObjBase.swacInstance);
            this.WorkerHub = SWAC_Base.WorkerHub;
            SWAC_Base.Guid = new base_imports.SWAC_Guid();
            this.Guid = SWAC_Base.Guid;
        };
        this.Config = SWAC_Base.Config;
        this.Logging = SWAC_Base.Logging;
        this.Reason = SWAC_Base.Reason;
        this.Defer = SWAC_Base.Defer;
        this.Exception = SWAC_Base.Exception;
        this.InvalidArgumentException = SWAC_Base.InvalidArgumentException;
        this.AccessViolationException = SWAC_Base.AccessViolationException;
        this.InternalException = SWAC_Base.InternalException;
        this.InvalidOperationException = SWAC_Base.InvalidOperationException;
        this.Eventing = {
            Publisher: base_imports.SWAC_Publisher,
            EventProxy: base_imports.SWAC_EventProxy
        };
        this.DPC = {
            Data: base_imports.SWAC_dpcDataFactory(),
            Node: base_imports.SWAC_dpcNodeFactory(),
            Permissions: base_imports.SWAC_Permissions,
            Transaction: base_imports.SWAC_DPC_Transaction
        };
        this.Guid = SWAC_Base.Guid;
        this.Hub = SWAC_Base.Hub;
        if (initMode) {
            this._constructor({ swacType: SWAC_Base, swacInstance: this });
        }
    }
    _constructor(swacObj) {
        this._swacObjBase = swacObj;
        this.initBase();
        if (this.Hub) {
            this.Hub.prototype.Extensions = {};
        }
    }
}
SWAC_Base.version = '2.0.1';
let getBaseString = () => {
    let bS = '\n';
    // enums & classes
    let classArray = Object.getOwnPropertyNames(base_imports).filter(function (iName) {
        if (iName.indexOf('SWAC_') !== -1) {
            return iName;
        }
        else {
            return '';
        }
    });
    let importClassArray = classArray.map(function (iName) {
        if (['SWAC_Flags', 'SWAC_Permissions'].indexOf(iName) !== -1) {
            return '';
        }
        else if (['SWAC_AccessViolationException', 'SWAC_InvalidArgumentException', 'SWAC_InternalException', 'SWAC_InvalidOperationException'].indexOf(iName) !== -1) {
            return 'class ' + iName + ' extends ' + base_imports['SWAC_Exception'].name + ' { }';
        }
        else if (base_imports[iName].name !== '') {
            return base_imports[iName].toString();
        }
        else {
            // minification management
            if (base_imports[iName].toString().indexOf('class', 0) === 0) {
                return base_imports[iName].toString().replace('class{', 'class ' + iName + '{');
            }
            else {
                return base_imports[iName].toString().replace('function(', 'function ' + iName + '(');
            }
        }
    });
    bS += importClassArray.filter((elem) => { return elem !== ''; }).join(';\n');
    // base_imports object replacement
    bS += 'let ' + base_imports.name + ' = {\n';
    let importArray = classArray.map(function (iName) {
        if (['SWAC_Flags', 'SWAC_Permissions'].indexOf(iName) !== -1) {
            return iName + ':' + JSON.stringify(base_imports[iName]);
        }
        if (base_imports[iName].name !== '') {
            return iName + ':' + base_imports[iName].name;
        }
        else {
            return iName + ':' + iName;
        }
    });
    bS += (importArray.join(',') + '};\n');
    // base class
    bS += SWAC_Base.toString();
    return bS;
};
var SWAC_Base$1 = SWAC_Base;
(function (SWAC_Base) {
    class Authentication extends SWAC_Authentication {
    }
    SWAC_Base.Authentication = Authentication;
    (function (DPC) {
        class Data extends SWAC_dpcDataFactory('') {
        }
        DPC.Data = Data;
        class Node extends SWAC_dpcNodeFactory('') {
        }
        DPC.Node = Node;
        (function (Permissions) {
            Permissions[Permissions["None"] = 0] = "None";
            Permissions[Permissions["Read"] = 1] = "Read";
            Permissions[Permissions["Write"] = 2] = "Write";
        })(DPC.Permissions || (DPC.Permissions = {}));
        class Transaction extends SWAC_DPC_Transaction {
        }
        DPC.Transaction = Transaction;
    })(SWAC_Base.DPC || (SWAC_Base.DPC = {}));
    class Hub extends SWAC_Hub {
    }
    SWAC_Base.Hub = Hub;
})(SWAC_Base || (SWAC_Base = {}));

/**
 * Class that manages SWAC web custom controls
 *
 * @class WebCC
 * @constructor
 *
 */
class WebCC_Base {
    constructor(WebCC, SWAC) {
        /**
        * Object to manage Extensions
        *
        * @property Extensions
        * @type Object
        */
        WebCC.Extensions = {};
        /**
        * Object to manage Properties
        *
        * @property Properties
        * @type Object
        */
        WebCC.Properties = {};
        /**
        * Object to manage Events
        *
        * @property Events
        * @type Object
        */
        WebCC.Events = {};
        /**
        * WebCC mergeProperty method
        *
        * @method mergeProperty
        * @param {object} property name of the property
        * @param {object} value new value
        * @param {object} path (optional) path in dot syntax of element of the object to update
        */
        WebCC.mergeProperty = function (property, value, path, mergeOptions) {
            if (!SWAC._internal.Utils.checkVersion || !SWAC.BootInstance || (SWAC._internal.Utils.checkVersion(SWAC.BootInstance._internal.containerInfo.containerVersion, '1.6.2') < 0)) {
                throw new SWAC.InvalidOperationException(3014);
            }
            if (!property || !SWAC.Hub.instance.dpc.open('properties.' + property)) {
                throw new SWAC.InvalidArgumentException(3016);
            }
            return SWAC.Hub.instance.dpc.open('properties.' + property).merge(value, path, mergeOptions, (path ? false : true));
        };
        /**
        * WebCC getProperty method
        *
        * @method getProperty
        * @param {object} property name of the property
        * @param {object} path (optional) path in dot syntax of the object to get from the property value
        */
        WebCC.getProperty = function (property, path) {
            var obj = null, retval = null, items = null;
            if (!SWAC._internal.Utils.checkVersion || !SWAC.BootInstance || (SWAC._internal.Utils.checkVersion(SWAC.BootInstance._internal.containerInfo.containerVersion, '1.6.2') < 0)) {
                throw new SWAC.InvalidOperationException(3014);
            }
            if (!property || !SWAC.Hub.instance.dpc.open('properties.' + property)) {
                throw new SWAC.InvalidArgumentException(3016);
            }
            obj = WebCC.Properties[property];
            if (path) {
                if (!SWAC._internal.Utils.checkPath(obj, path)) {
                    throw new SWAC.InvalidArgumentException(3017, '.');
                }
                items = path.match(/[^(\.|\'|\"|\[|\])]+/g);
                if (items) {
                    retval = items.reduce(function index(o, i) {
                        return (o && (o[i] !== undefined)) ? o[i] : (i === '' ? o : undefined);
                    }, obj);
                }
            }
            else {
                retval = obj;
            }
            return retval;
        };
        /**
        * WebCC removeProperty method
        *
        * @method removeProperty
        * @param {object} property name of the property
        * @param {object} path path in dot syntax of the object to remove from the property value
        */
        WebCC.removeProperty = function (property, path) {
            var obj = null, newObj = null, removePath = null;
            if (!SWAC._internal.Utils.checkVersion || !SWAC.BootInstance || (SWAC._internal.Utils.checkVersion(SWAC.BootInstance._internal.containerInfo.containerVersion, '1.6.2') < 0)) {
                throw new SWAC.InvalidOperationException(3014);
            }
            if (!property || !SWAC.Hub.instance.dpc.open('properties.' + property)) {
                throw new SWAC.InvalidArgumentException(3016);
            }
            if (!path) {
                SWAC.Hub.instance.dpc.open('properties.' + property).set(undefined);
                return;
            }
            obj = WebCC.Properties[property];
            if (!SWAC._internal.Utils.checkPath(obj, path)) {
                throw new SWAC.InvalidArgumentException(3017, '.');
            }
            removePath = function (obj, path) {
                var _obj = JSON.parse(JSON.stringify(obj)), keys = path.match(/[^(\.|\'|\"|\[|\])]+/g);
                keys.reduce(function (acc, key, index) {
                    if (index === keys.length - 1) {
                        if (Array.isArray(acc)) {
                            acc.splice(key, 1);
                        }
                        else {
                            delete acc[key];
                        }
                        return true;
                    }
                    return acc[key];
                }, _obj);
                return _obj;
            };
            try {
                newObj = removePath(obj, path);
            }
            catch (e) {
                throw new SWAC.InvalidArgumentException(3016);
            }
            SWAC.Hub.instance.dpc.open('properties.' + property).set(newObj, path);
        };
        WebCC.beginInitialize = function (implementation, final) {
            var _that = this, _defer = new SWAC.Defer(), _hub, _controlWrapper, _propChangedCallbacks = [], _onTransactionCallbacks = [], _languageChangedCallbacks = [], _firePropChanged = function (data) {
                for (var i = 0; i < _propChangedCallbacks.length; i++) {
                    _propChangedCallbacks[i](data);
                }
            }, _subscribePropChange = function (cb) {
                _propChangedCallbacks.push(cb);
            }, _fireOnTransaction = function (data) {
                for (var i = 0; i < _onTransactionCallbacks.length; i++) {
                    _onTransactionCallbacks[i](data);
                }
            }, _subscribeOnTransaction = function (cb) {
                _onTransactionCallbacks.push(cb);
            }, _fireLanguageChanged = function (data) {
                for (var i = 0; i < _languageChangedCallbacks.length; i++) {
                    _languageChangedCallbacks[i](data);
                }
            }, _subscribeLanguageChange = function (cb) {
                _languageChangedCallbacks.push(cb);
            }, _failed = function (reason) {
                _defer.reject({ result: false, message: (((typeof reason !== 'undefined') && (typeof reason.message !== 'undefined')) ? reason.message : reason) });
            };
            // check if the function has already been called
            if (typeof _that._internal.initialized !== 'undefined') {
                _defer.reject({ result: false, message: 'beginInitialize method has already been called' });
                return _defer.promise;
            }
            // Function to create a wrapper starting from the specified contract
            var _makeWrapper = function (controlObj) {
                var retObj = {}, eventCounter, property;
                // Map methods
                for (property in controlObj.methods) {
                    if (controlObj.methods.hasOwnProperty(property)) {
                        if (typeof controlObj.methods[property] === 'function') {
                            retObj[property] = controlObj.methods[property].bind(controlObj.methods);
                        }
                    }
                }
                // Map properties
                retObj.dpc = {};
                retObj.dpc.structure = [];
                retObj.dpc.structure.push({ key: 'properties' });
                if (controlObj.properties && (typeof controlObj.properties === 'object')) {
                    for (property in controlObj.properties) {
                        if (controlObj.properties.hasOwnProperty(property)) {
                            if (property && property.match('^[a-zA-Z0-9_]*$')) {
                                retObj.dpc.structure.push({ key: 'properties.' + property, value: controlObj.properties[property] });
                            }
                            else {
                                SWAC.Logging.log('Property name: ' + property + ' is not valid. It contains not Alphanumeric characters only underscores are allowed.', SWAC.Logging.Level.External);
                            }
                        }
                    }
                }
                retObj.dpc.bind = function () { };
                // Map events
                if (controlObj.events && (Object.prototype.toString.call(controlObj.events) === '[object Array]')) {
                    for (eventCounter = 0; eventCounter < controlObj.events.length; eventCounter++) {
                        retObj[controlObj.events[eventCounter]] = (() => {
                            var _theEventPublisher = new SWAC.Eventing.Publisher(controlObj.events[eventCounter]);
                            _theEventPublisher.event.fire = (data) => {
                                _theEventPublisher.notify(data);
                            };
                            return _theEventPublisher.event;
                        })();
                    }
                }
                return retObj;
            };
            _controlWrapper = _makeWrapper(implementation);
            // Start exporting
            _hub = new SWAC.Hub(_controlWrapper);
            _hub.beginExpose(function () {
                return new Promise((resolve, reject) => {
                    var dpcName = '', eventObj = {};
                    WebCC.Extensions = _hub.Extensions;
                    var inSet = false;
                    WebCC.onPropertyChanged = { subscribe: _subscribePropChange };
                    _hub.dpc.open('properties').onValueChanged.subscribe(function (event) {
                        dpcName = event.data.key.substr(('properties.').length);
                        if (!inSet) {
                            if (implementation.properties.hasOwnProperty(dpcName)) {
                                eventObj = { key: dpcName, value: event.data.value };
                                if (event.data.path) {
                                    eventObj.path = event.data.path;
                                }
                                _firePropChanged(eventObj);
                            }
                        }
                    });
                    WebCC.onTransaction = { subscribe: _subscribeOnTransaction };
                    _hub.transaction.onTransaction.subscribe(function (event) {
                        var results = [];
                        if (event.data.entries.length > 0) {
                            event.data.entries.forEach(function (item) {
                                dpcName = item.key.substr(('properties.').length);
                                if (item.result.error) {
                                    results.push({ key: dpcName, error: item.result.error });
                                }
                                else {
                                    results.push({ key: dpcName, value: item.result.data });
                                }
                            });
                        }
                        if (implementation.properties.hasOwnProperty(dpcName)) {
                            _fireOnTransaction(results);
                        }
                    });
                    WebCC.onLanguageChanged = { subscribe: _subscribeLanguageChange };
                    _hub.status.onValueChanged.subscribe(function (event) {
                        if (event.data.key === 'language') {
                            _fireLanguageChanged(event.data.value);
                        }
                    });
                    var _names = _hub.dpc.open('properties').list();
                    var _dpcGet = function (name) {
                        return function () {
                            var value = _hub.dpc.open('properties').get(name);
                            return (typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value);
                        };
                    };
                    var _dpcSet = function (name) {
                        return function (value) {
                            inSet = true;
                            _hub.dpc.open('properties').set(name, value);
                            inSet = false;
                        };
                    };
                    for (var i = 0; i < _names.length; i++) {
                        Object.defineProperty(WebCC.Properties, _names[i], {
                            enumerable: true,
                            get: _dpcGet(_names[i]),
                            set: _dpcSet(_names[i])
                        });
                    }
                    Object.defineProperty(WebCC, 'isDesignMode', {
                        enumerable: false,
                        get: function () {
                            return _hub.status.open('isDesignMode').get();
                        }
                    });
                    Object.defineProperty(WebCC, 'language', {
                        enumerable: false,
                        get: function () {
                            return _hub.status.open('language').get();
                        }
                    });
                    WebCC.Events.fire = function (eventName, eventData) {
                        if (_controlWrapper.hasOwnProperty(eventName)) {
                            _controlWrapper[eventName].fire(eventData);
                        }
                    };
                    _that._internal.initialized = true;
                    if (final && typeof final === 'function') {
                        var finalRetVal = final();
                        if (finalRetVal && finalRetVal.then) {
                            finalRetVal.then(function () {
                                resolve();
                            }, function (reason) {
                                reject(reason);
                            });
                        }
                        else {
                            resolve();
                        }
                    }
                    else {
                        resolve();
                    }
                });
            }).then(function () {
                _defer.fulfill(true);
            }, _failed);
            return _defer.promise;
        };
        return WebCC;
    }
    ;
}

var __classPrivateFieldSet$3 = (undefined && undefined.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet$4 = (undefined && undefined.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SWAC_Interfaces_instances, _SWAC_Interfaces__swac, _SWAC_Interfaces__cache, _SWAC_Interfaces__cachedEventPublisher, _SWAC_Interfaces__available, _SWAC_Interfaces__owner, _SWAC_Interfaces__requestedInterfacesList, _SWAC_Interfaces__findInRequestedInterfacesList, _SWAC_Interfaces__beginRequestInterfaceCallback, _SWAC_Interfaces__beginCall, _SWAC_Interfaces__exposeInterface, _SWAC_Interfaces__fireEvent;
class SWAC_Interfaces {
    constructor(SWACInstance, keys, owner) {
        _SWAC_Interfaces_instances.add(this);
        _SWAC_Interfaces__swac.set(this, null);
        _SWAC_Interfaces__cache.set(this, {});
        _SWAC_Interfaces__cachedEventPublisher.set(this, {});
        _SWAC_Interfaces__available.set(this, void 0);
        _SWAC_Interfaces__owner.set(this, void 0);
        _SWAC_Interfaces__requestedInterfacesList.set(this, []);
        /**
         * Returns a list of names for all Interfaces defined in component
         *
         * @method list
         * @return {Array} Array of strings containing the interface names
         */
        this.list = () => {
            return __classPrivateFieldGet$4(this, _SWAC_Interfaces__available, "f");
        };
        /**
        * Check if an interface exists for the current component
        *
        * @method has
        * @param {String} name name of the interface.
        * @return {Boolean} true or false if the interface exists
        */
        this.has = (name) => {
            return (__classPrivateFieldGet$4(this, _SWAC_Interfaces__available, "f").indexOf(name) >= 0);
        };
        /**
        * Get the specified interface
        *
        * @method beginGet
        * @param {String} name name of the required interface
        * @return {Object} an object defer.promise
        */
        this.beginGet = (name) => {
            var defer = new (__classPrivateFieldGet$4(this, _SWAC_Interfaces__swac, "f").Defer)();
            if (__classPrivateFieldGet$4(this, _SWAC_Interfaces__cache, "f")[name]) {
                defer.fulfill(__classPrivateFieldGet$4(this, _SWAC_Interfaces__cache, "f")[name]);
            }
            else if (this.has(name)) {
                if (!__classPrivateFieldGet$4(this, _SWAC_Interfaces_instances, "m", _SWAC_Interfaces__findInRequestedInterfacesList).call(this, name)) {
                    __classPrivateFieldGet$4(this, _SWAC_Interfaces__owner, "f")._internal.beginRequestInterface(name).then((value) => {
                        __classPrivateFieldGet$4(this, _SWAC_Interfaces_instances, "m", _SWAC_Interfaces__beginRequestInterfaceCallback).call(this, name, value, false);
                        __classPrivateFieldGet$4(this, _SWAC_Interfaces__swac, "f").Communication._internal.call(__classPrivateFieldGet$4(this, _SWAC_Interfaces__owner, "f")._internal.iframe.getIFrame().name, 'interfaceReady', [name]); // Send interfaceReady here after fulfulling the promise with the interface, otherwise there might be a timing issue where the component got activated before the interface user can actually register for any event!
                    }, (reason) => {
                        __classPrivateFieldGet$4(this, _SWAC_Interfaces_instances, "m", _SWAC_Interfaces__beginRequestInterfaceCallback).call(this, name, reason, true);
                    });
                }
                __classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f").push({ name: name, defer: defer });
            }
            else {
                defer.reject(new (__classPrivateFieldGet$4(this, _SWAC_Interfaces__swac, "f").Reason)(14001));
            }
            return defer.promise;
        };
        _SWAC_Interfaces__exposeInterface.set(this, (name, api, events) => {
            var inf = {}, method, args, fn, i = 0, event, evPub;
            if (!__classPrivateFieldGet$4(this, _SWAC_Interfaces__cache, "f")[name]) {
                // Methods
                for (method in api) {
                    if (api.hasOwnProperty(method)) {
                        args = api[method].join(', ');
                        fn = 'return function (' + args + ') { var myargs = Array.prototype.slice.call(arguments, 0); var args = ["' + method + '", myargs, "' + name + '" ]; return fn.apply( ctx, args ); };';
                        inf[method] = (new Function('ctx', 'fn', fn))(this, __classPrivateFieldGet$4(this, _SWAC_Interfaces_instances, "m", _SWAC_Interfaces__beginCall));
                    }
                }
                // EVENTS
                for (i = 0; i < events.length; i++) {
                    event = events[i];
                    evPub = new (__classPrivateFieldGet$4(this, _SWAC_Interfaces__swac, "f").Eventing.Publisher)(event);
                    __classPrivateFieldGet$4(this, _SWAC_Interfaces__cachedEventPublisher, "f")[name] = __classPrivateFieldGet$4(this, _SWAC_Interfaces__cachedEventPublisher, "f")[name] || {};
                    __classPrivateFieldGet$4(this, _SWAC_Interfaces__cachedEventPublisher, "f")[name][event] = evPub;
                    inf[event] = evPub.event;
                }
                __classPrivateFieldGet$4(this, _SWAC_Interfaces__cache, "f")[name] = inf;
            }
        });
        _SWAC_Interfaces__fireEvent.set(this, (eventName, event, inf) => {
            if (__classPrivateFieldGet$4(this, _SWAC_Interfaces__cachedEventPublisher, "f")[inf] && __classPrivateFieldGet$4(this, _SWAC_Interfaces__cachedEventPublisher, "f")[inf][eventName]) {
                __classPrivateFieldGet$4(this, _SWAC_Interfaces__cachedEventPublisher, "f")[inf][eventName].notify(event);
            }
        });
        this._internal = {
            exposeInterface: __classPrivateFieldGet$4(this, _SWAC_Interfaces__exposeInterface, "f"),
            fire: __classPrivateFieldGet$4(this, _SWAC_Interfaces__fireEvent, "f")
        };
        __classPrivateFieldSet$3(this, _SWAC_Interfaces__swac, SWACInstance, "f");
        __classPrivateFieldSet$3(this, _SWAC_Interfaces__owner, owner, "f");
        __classPrivateFieldSet$3(this, _SWAC_Interfaces__available, keys, "f");
    }
}
_SWAC_Interfaces__swac = new WeakMap(), _SWAC_Interfaces__cache = new WeakMap(), _SWAC_Interfaces__cachedEventPublisher = new WeakMap(), _SWAC_Interfaces__available = new WeakMap(), _SWAC_Interfaces__owner = new WeakMap(), _SWAC_Interfaces__requestedInterfacesList = new WeakMap(), _SWAC_Interfaces__exposeInterface = new WeakMap(), _SWAC_Interfaces__fireEvent = new WeakMap(), _SWAC_Interfaces_instances = new WeakSet(), _SWAC_Interfaces__findInRequestedInterfacesList = function _SWAC_Interfaces__findInRequestedInterfacesList(interfaceName) {
    var i;
    for (i = 0; i < __classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f").length; i++) {
        if (__classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f")[i].name === interfaceName) {
            return true;
        }
    }
    return false;
}, _SWAC_Interfaces__beginRequestInterfaceCallback = function _SWAC_Interfaces__beginRequestInterfaceCallback(name, response, reject) {
    var i;
    for (i = __classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f").length - 1; i >= 0; i--) {
        if (__classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f")[i].name === name) {
            if (!reject) {
                __classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f")[i].defer.fulfill(response);
            }
            else {
                __classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f")[i].defer.reject(response);
            }
            __classPrivateFieldGet$4(this, _SWAC_Interfaces__requestedInterfacesList, "f").splice(i, 1);
        }
    }
}, _SWAC_Interfaces__beginCall = function _SWAC_Interfaces__beginCall(method, args, inf) {
    return __classPrivateFieldGet$4(this, _SWAC_Interfaces__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$4(this, _SWAC_Interfaces__owner, "f")._internal.iframe.getIFrame().name, __classPrivateFieldGet$4(this, _SWAC_Interfaces__swac, "f").Config.TimeOuts.Proxy.Functions, 'call', [method, args, inf]);
};

var __classPrivateFieldSet$2 = (undefined && undefined.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet$3 = (undefined && undefined.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SWAC_Component_instances, _SWAC_Component__swac, _SWAC_Component__rootnode, _SWAC_Component__name, _SWAC_Component__internalName, _SWAC_Component__iframe, _SWAC_Component__type, _SWAC_Component__settings, _SWAC_Component__addDpcValues, _SWAC_Component__activateRemoveOnRedirect, _SWAC_Component__containerOnReadyEvent, _SWAC_Component__lastIsDirtyValue, _SWAC_Component__visibility, _SWAC_Component__dirty, _SWAC_Component__onReady, _SWAC_Component__supportedMouseEventList, _SWAC_Component__registeredEventList, _SWAC_Component__privateDpc, _SWAC_Component__authentication, _SWAC_Component__proxy, _SWAC_Component__eventPublishers, _SWAC_Component__id, _SWAC_Component__beginCall, _SWAC_Component__beginRequestInterface, _SWAC_Component__beginRequestService, _SWAC_Component__callService, _SWAC_Component__checkComponent, _SWAC_Component__createForwarder, _SWAC_Component__setTransactionId, _SWAC_Component__setTransactionState, _SWAC_Component__fireOnTransaction, _SWAC_Component__getPublicNode, _SWAC_Component__beginExpose, _SWAC_Component__fire, _SWAC_Component__dpcChanged, _SWAC_Component__close, _SWAC_Component__beginHandshake, _SWAC_Component__tlsMessage, _SWAC_Component__getCurrentUrl, _SWAC_Component__setCurrentUrl, _SWAC_Component__removeComponentServiceAndBubble, _SWAC_Component__removeFromRegisteredEventList, _SWAC_Component__getRegisteredEvent, _SWAC_Component__getEventLevelAndCategory, _SWAC_Component__eventAdapter, _SWAC_Component__manageEvent, _SWAC_Component__isMouseEventSupported, _SWAC_Component__subscribeEvent, _SWAC_Component__unsubscribeEvent, _SWAC_Component__bubbleEvent;
class SWAC_Component {
    constructor(SWACInstance, name, iframe, type, settings, lastUrl, ...rest) {
        _SWAC_Component_instances.add(this);
        _SWAC_Component__swac.set(this, null);
        _SWAC_Component__rootnode.set(this, null);
        _SWAC_Component__name.set(this, void 0);
        _SWAC_Component__internalName.set(this, void 0);
        _SWAC_Component__iframe.set(this, void 0);
        _SWAC_Component__type.set(this, void 0);
        _SWAC_Component__settings.set(this, void 0);
        _SWAC_Component__addDpcValues.set(this, void 0);
        _SWAC_Component__activateRemoveOnRedirect.set(this, void 0);
        _SWAC_Component__containerOnReadyEvent.set(this, void 0);
        _SWAC_Component__lastIsDirtyValue.set(this, false);
        _SWAC_Component__visibility.set(this, 'hidden'); // Initial state
        _SWAC_Component__dirty.set(this, false); // Turns dirty when the original component got removed but this remote proxy may still exist
        _SWAC_Component__onReady.set(this, null);
        _SWAC_Component__supportedMouseEventList.set(this, 'click dblclick mousedown mousemove mouseup');
        _SWAC_Component__registeredEventList.set(this, []); // list of registered events
        _SWAC_Component__privateDpc.set(this, {}); // this is the DPC accessor the framework is working on. (Won't result in forwarding towards container, avoiding loop)
        _SWAC_Component__authentication.set(this, void 0); // Authentication object
        _SWAC_Component__proxy.set(this, {});
        _SWAC_Component__eventPublishers.set(this, {}); // Object use to take reference of this.#_swac.Eventing.Publisher used for component events
        _SWAC_Component__id.set(this, null); // Unique ID for this component instance in the container
        this._publicNode = null;
        /**
        * Component's name
        *
        * @method name
        * @return {String} returns the name of the component
        */
        this.name = () => { return __classPrivateFieldGet$3(this, _SWAC_Component__name, "f"); };
        /**
        * Type of the component as specified during creation
        *
        * @method type
        * @type string
        */
        this.type = () => { return __classPrivateFieldGet$3(this, _SWAC_Component__type, "f"); };
        this.swacVersion = '1.0.0';
        /**
        * Component's guid
        *
        * @method guid
        * @return {String} returns the guid of the component
        */
        this.guid = () => { return __classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f").split('>_')[1]; };
        /**
         * Sets the visibility of the component
         *
         * @method beginShow
         * @param {bool} visible the component is visible or not
         * @return {object} an object defer.promise
         */
        this.beginShow = (visible) => {
            var defer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)(), newstate = visible ? 'visible' : 'hidden', change;
            if (__classPrivateFieldGet$3(this, _SWAC_Component__dirty, "f")) {
                defer.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13001));
            }
            else {
                if (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.toLowerCase() !== 'ui') {
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Headless components cannot be turned visible', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                    defer.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13002));
                }
                else if (newstate === __classPrivateFieldGet$3(this, _SWAC_Component__visibility, "f")) {
                    defer.fulfill();
                }
                else {
                    change = () => {
                        __classPrivateFieldSet$2(this, _SWAC_Component__visibility, newstate, "f");
                        __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f").show(visible);
                    };
                    // Send notification to hosted component
                    return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Internal, 'show', [visible]).then(change, change); // Turn visible once the component returned from its event handlers.
                }
            }
            return defer.promise;
        };
        /**
        * Removes the component
        *
        * @method beginRemove
        * @param {Object} reason the reason for component removal
        * @return {object} an object defer.promise
        */
        this.beginRemove = (reason) => {
            var defer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)(), clean = () => {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Container._internal.remove(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f"), reason);
                __classPrivateFieldSet$2(this, _SWAC_Component__iframe, null, "f");
                __classPrivateFieldSet$2(this, _SWAC_Component__dirty, true, "f");
                __classPrivateFieldSet$2(this, _SWAC_Component__proxy, null, "f");
                __classPrivateFieldSet$2(this, _SWAC_Component__eventPublishers, null, "f");
            };
            if (__classPrivateFieldGet$3(this, _SWAC_Component__dirty, "f")) {
                defer.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13001));
            }
            else {
                // Send remove message to component and remove iframe on resolved promise.
                return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Remove, 'remove', [reason]).then(() => { clean(); }, (reason) => {
                    clean();
                    throw reason;
                });
            }
            return defer.promise;
        };
        /**
        * Request of clean up for the component
        *
        * @method beginCleanUpRequest
        * @return {Object} defer.promise return a defer object (to be fullfilled or rejected)
        */
        this.beginCleanUpRequest = () => {
            if (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('sharedworker') === 0) { // Not available in Shared Worker
                return Promise.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13014));
            }
            else {
                return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.CleanUp, 'cleanUp', [], true);
            }
        };
        /**
         * Moves and resizes the component
         *
         * @method beginPosition
         * @param {String} left left position
         * @param {String} top top position
         * @param {String} width width size
         * @param {String} height height size
         * @return {object} an object defer.promise
         */
        this.beginPosition = (left, top, width, height) => {
            var defer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)();
            if (__classPrivateFieldGet$3(this, _SWAC_Component__dirty, "f")) {
                defer.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13001));
                return defer.promise;
            }
            else if (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.toLowerCase() !== 'ui') {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Headless components cannot be positioned', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                defer.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13002));
                return defer.promise;
            }
            __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").left = left;
            __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").top = top;
            __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").width = width;
            __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").height = height;
            __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f").setPosition(__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").left, __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").top, __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").width, __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").height);
            // Send notification to hosted component
            return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Internal, 'position', [left, top, width, height]);
        };
        /**
       * Get position and size of the component
       *
       * @method getPosition
       * @return {object} returns an object containing the following properties:
       * @return {String} left left position
       * @return {String} top top position
       * @return {String} width width size
       * @return {String} height height size
       */
        this.getPosition = () => {
            if (__classPrivateFieldGet$3(this, _SWAC_Component__dirty, "f")) {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Error calling getPosition method for component ' + __classPrivateFieldGet$3(this, _SWAC_Component__name, "f") + '. Reason: ' + (new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(13001)), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                return null;
            }
            else {
                if (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.toLowerCase() !== 'ui') {
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Position is not available for headless components', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                    return null;
                }
                else {
                    return __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f").getPosition();
                }
            }
        };
        _SWAC_Component__beginRequestInterface.set(this, (name) => {
            var defer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)();
            __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Internal, 'beginRequestInterface', [name]).then((inf) => {
                if (inf) {
                    if (this.interfaces) {
                        this.interfaces._internal.exposeInterface(inf.name, inf.api, inf.events);
                        this.interfaces.beginGet(name).then((value) => {
                            defer.fulfill(value);
                        }, (reason) => {
                            defer.reject(reason);
                        });
                    }
                }
                else {
                    defer.reject(new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Reason)(14001));
                }
            }, (reason) => {
                defer.reject(reason);
            });
            return defer.promise;
        });
        _SWAC_Component__beginRequestService.set(this, (serviceReq, fullname) => {
            // Promise is created/managed by this.#_swac.Services, no chaining is necessary here
            let serviceName = '', newCmpName = '';
            if (typeof serviceReq === 'string') {
                serviceName = serviceReq;
                newCmpName = fullname;
            }
            else {
                if (Array.isArray(serviceReq.a)) {
                    serviceName = serviceReq.a[0];
                }
                else {
                    serviceName = serviceReq.a;
                }
                newCmpName = serviceReq.o;
            }
            return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Services._internal.beginRequestService(serviceName, newCmpName);
        });
        _SWAC_Component__callService.set(this, (method, args, service, newCmpName) => {
            return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Services._internal.callMethod(newCmpName, service, method, args);
        });
        _SWAC_Component__checkComponent.set(this, () => {
            var defer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)();
            defer.fulfill();
            return defer.promise;
        });
        _SWAC_Component__createForwarder.set(this, () => {
            return (key, type, content) => {
                var res = null;
                if (type === 'beginMerge') {
                    return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginDpcMerge(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), key, 'merge', content);
                }
                else if (type === 'addQueue') {
                    this.transaction._internal.addInQueue(key, content);
                }
                else if (type === 'add' || type === 'set' || type === 'remove') {
                    // Fire and forget here
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.dpcChanged(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), key, type, content);
                }
                else if (type === 'get') {
                    // Return promise for get-call
                    return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginDpcGet(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), key);
                }
                else if (type === 'beginset') {
                    if ((__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.checkVersion(__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").version, '1.1.0') <= 0)) {
                        res = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)();
                        __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.dpcChanged(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), key, 'set', content);
                        res.fulfill({ modified: false });
                        return res.promise;
                    }
                    else {
                        // Return promise for get-call
                        return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginDpcSet(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), key, type, content).then(function (data) {
                            if (typeof data === 'object' && typeof data.modified === 'boolean') {
                                return data;
                            }
                            return { modified: false };
                        }, function (reason) {
                            throw reason;
                        });
                    }
                }
            };
        });
        _SWAC_Component__setTransactionId.set(this, (value) => {
            this._publicNode.transactionId = value;
            if (value === null) {
                delete this._publicNode.transactionState;
            }
        });
        _SWAC_Component__setTransactionState.set(this, (value) => {
            this._publicNode.transactionState = value;
        });
        _SWAC_Component__fireOnTransaction.set(this, (data) => {
            var _transactionId = this.transaction.getId();
            this.transaction._internal.fireOnTransaction(data);
            if ((data.transactionId !== this._publicNode.transactionId) && _transactionId) {
                this._publicNode.transactionId = _transactionId;
                this._publicNode.transactionState = 'start';
            }
            else {
                this._publicNode.transactionId = null;
                delete this._publicNode.transactionState;
            }
        });
        _SWAC_Component__getPublicNode.set(this, () => {
            return this._publicNode;
        });
        _SWAC_Component__beginExpose.set(this, (api, events, hasPublicDpc, interfaces, version) => {
            var defer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)(), internalDefer, failed, proceed, flags, args, fn, i = 0, event, method;
            this.swacVersion = '2.0.1';
            if (version) {
                this.swacVersion = version;
            }
            // Methods
            for (method in api) {
                if (api.hasOwnProperty(method)) {
                    args = api[method].join(', ');
                    fn = 'return function (' + args + ') { var myargs = Array.prototype.slice.call(arguments, 0); var args = ["' + method + '", myargs ]; return fn.apply( ctx, args ); };';
                    __classPrivateFieldGet$3(this, _SWAC_Component__proxy, "f")[method] = (new Function('ctx', 'fn', fn))(this, __classPrivateFieldGet$3(this, _SWAC_Component_instances, "m", _SWAC_Component__beginCall));
                }
            }
            // Events
            for (i = 0; i < events.length; i++) {
                event = events[i];
                __classPrivateFieldGet$3(this, _SWAC_Component__eventPublishers, "f")[event] = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Eventing.Publisher)(event);
                __classPrivateFieldGet$3(this, _SWAC_Component__proxy, "f")[event] = __classPrivateFieldGet$3(this, _SWAC_Component__eventPublishers, "f")[event].event;
            }
            // Interfaces
            this.interfaces = new SWAC_Interfaces(__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f"), interfaces, this);
            failed = (reason) => {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Container._internal.fireOnFailure(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), 'expose', reason.message, false);
                defer.reject(reason);
            };
            proceed = () => {
                var services = __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Services.list(), i = 0, cntService = [], servicesOption = {};
                for (i = 0; i < services.length; i++) {
                    servicesOption[services[i]] = __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Services.getInfo(services[i]);
                    if (!servicesOption[services[i]]['provider']) {
                        if (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.getFullName()) { // support for mixed component performing the service registration before receiving the fullname (e.g.: before swacboot.start)
                            servicesOption[services[i]]['provider'] = __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.getFullName();
                        }
                        else if (typeof window['swacPostMessage'] !== 'function' && window.parent === self) {
                            servicesOption[services[i]]['provider'] = ['<root>']; // support for top level container that will never have a fullname
                        }
                        else { // no service delegation without provider info
                            servicesOption[services[i]]['delegable'] = false;
                        }
                    }
                }
                if (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.checkVersion(this.swacVersion, '1.4.0') >= 0) { // service delegation requires swacVersion >= 1.4.0
                    let hubService = null;
                    if (window['SWAC'] && typeof window['SWAC'].Hub.instance === 'object') {
                        hubService = window['SWAC'].Hub.instance.services;
                    }
                    else if (window['SWACBoot'] && window['SWACBoot']._internal.hasOwnProperty('swacRef') && window['SWACBoot']._internal.swacRef) {
                        if (typeof window['SWACBoot']._internal.swacRef.Hub.instance === 'object') {
                            hubService = window['SWACBoot']._internal.swacRef.Hub.instance.services;
                        }
                    }
                    if (hubService !== null) {
                        cntService = hubService.list({ delegable: true });
                        for (i = 0; i < cntService.length; i++) {
                            if (services.indexOf(cntService[i]) === -1) {
                                servicesOption[cntService[i]] = hubService.getInfo(cntService[i]);
                            }
                        }
                    }
                }
                // Enable prolong also for beginExpose
                internalDefer = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Defer)();
                defer.fulfill(internalDefer.promise);
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Internal, 'ready', [services, servicesOption]).then(() => {
                    // Check if the component hub is still present
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Proxy.Functions, 'dpcGet', ['private.isDirty']).then(() => {
                        internalDefer.fulfill();
                        __classPrivateFieldGet$3(this, _SWAC_Component__containerOnReadyEvent, "f").notify({ name: __classPrivateFieldGet$3(this, _SWAC_Component__name, "f"), fullname: __classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f") }, true);
                        __classPrivateFieldGet$3(this, _SWAC_Component__onReady, "f").notify({ name: __classPrivateFieldGet$3(this, _SWAC_Component__name, "f"), fullname: __classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f") }, true);
                        delete this._internal.notReady;
                        if (__classPrivateFieldGet$3(this, _SWAC_Component__activateRemoveOnRedirect, "f") > -1) {
                            setTimeout(() => {
                                if (__classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f")) {
                                    __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f").removeOnRedirect = true;
                                }
                            }, __classPrivateFieldGet$3(this, _SWAC_Component__activateRemoveOnRedirect, "f") * 1000);
                        }
                    }, (reason) => {
                        internalDefer.reject(reason);
                    });
                }, (reason) => {
                    internalDefer.reject(reason);
                });
            };
            // dpc
            flags = __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC._internal.Flags.Proxy | __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Write | __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Read;
            __classPrivateFieldSet$2(this, _SWAC_Component__rootnode, new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Node)(__classPrivateFieldGet$3(this, _SWAC_Component__createForwarder, "f").call(this), __classPrivateFieldGet$3(this, _SWAC_Component__id, "f"), flags), "f");
            __classPrivateFieldSet$2(this, _SWAC_Component__privateDpc, __classPrivateFieldGet$3(this, _SWAC_Component__rootnode, "f").access(__classPrivateFieldGet$3(this, _SWAC_Component__id, "f")), "f"); // internal accessor, full permissions
            __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Internal, 'bind', []).then(proceed, failed);
            return defer.promise;
        });
        _SWAC_Component__fire.set(this, (evtname, evtobject, inf) => {
            if (typeof inf === 'string') {
                if (this.interfaces) {
                    this.interfaces._internal.fire(evtname, evtobject, inf);
                }
            }
            else {
                if (__classPrivateFieldGet$3(this, _SWAC_Component__eventPublishers, "f")[evtname]) {
                    __classPrivateFieldGet$3(this, _SWAC_Component__eventPublishers, "f")[evtname].notify(evtobject);
                }
            }
        });
        _SWAC_Component__dpcChanged.set(this, (key, type, content) => {
            var succCallback, oldState = {
                transactionId: (this._publicNode !== null) ? this._publicNode.transactionId : undefined,
                transactionState: (this._publicNode !== null) ? this._publicNode.transactionState : undefined
            };
            if (content.transactionId) {
                this._publicNode.transactionId = content.transactionId;
                this._publicNode.transactionState = content.transactionState;
            }
            if (type === 'remove') {
                __classPrivateFieldGet$3(this, _SWAC_Component__privateDpc, "f").remove(key);
            }
            else if (type === 'add') {
                {
                    if (key.toLowerCase().indexOf('private.') !== -1) {
                        content.flags = content.flags ^ __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Write;
                    }
                    if (key === 'public') {
                        if (__classPrivateFieldGet$3(this, _SWAC_Component__rootnode, "f").open('public') === undefined) {
                            this._publicNode = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Node)(__classPrivateFieldGet$3(this, _SWAC_Component__rootnode, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__id, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Read | __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Write | __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC._internal.Flags.Proxy, 'public');
                            this._publicNode.componentVersion = this.swacVersion;
                            this._publicNode.addDpcValues = __classPrivateFieldGet$3(this, _SWAC_Component__addDpcValues, "f");
                        }
                    }
                    else {
                        __classPrivateFieldGet$3(this, _SWAC_Component__privateDpc, "f").add(key, content.flags);
                    }
                    if (key === 'private') {
                        if (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('sharedworker') === -1) { // Not available in Shared Worker
                            this.status = __classPrivateFieldGet$3(this, _SWAC_Component__rootnode, "f").open('private').access();
                        }
                    }
                    if (key === 'public') {
                        if (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('sharedworker') === -1) { // Not available in Shared Worker
                            this.dpc = __classPrivateFieldGet$3(this, _SWAC_Component__rootnode, "f").open('public').access();
                        }
                    }
                }
            }
            else if (type === 'set') {
                {
                    if (key.toLowerCase().indexOf('private.') !== -1) {
                        if (content.flags & __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Write) {
                            content.flags = content.flags ^ __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Permissions.Write;
                        }
                    }
                    if (typeof content.goFromContainer !== 'undefined') {
                        this._publicNode.transactionState = 'forceSet';
                    }
                    __classPrivateFieldGet$3(this, _SWAC_Component__privateDpc, "f").set(key, (__classPrivateFieldGet$3(this, _SWAC_Component__addDpcValues, "f")) ? content.value : null, content.type, content.flags, content.diffPath); // set (without setting an actual value)
                    if (oldState.transactionId) {
                        this._publicNode.transactionId = oldState.transactionId;
                        this._publicNode.transactionState = oldState.transactionState;
                    }
                }
            }
            if (((type === 'set')) && (key === 'private.isDirty')) {
                succCallback = () => {
                    return (value) => {
                        if (typeof (value) === 'boolean') {
                            __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Container._internal.setComponentInternalStatus(__classPrivateFieldGet$3(this, _SWAC_Component__name, "f"), value);
                        }
                    };
                };
                __classPrivateFieldGet$3(this, _SWAC_Component__rootnode, "f").access().open(key).beginGet().then(succCallback()).catch(function () { });
            }
        });
        _SWAC_Component__close.set(this, (reason) => {
            __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Close request received, removing component.', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
            this.beginRemove(reason).catch(function () { });
        });
        _SWAC_Component__beginHandshake.set(this, (tlsHandler, timeout) => {
            return __classPrivateFieldGet$3(this, _SWAC_Component__authentication, "f")._internal.beginHandshake(tlsHandler, null, timeout);
        });
        _SWAC_Component__tlsMessage.set(this, (message) => {
            __classPrivateFieldGet$3(this, _SWAC_Component__authentication, "f")._internal.receiveMessage(message);
        });
        _SWAC_Component__getCurrentUrl.set(this, () => {
            return this._lastUrl;
        });
        /**
       * Returns the html domain of the component
       *
       * @method getDomain
       * @return {string} domain domain of component
       */
        this.getDomain = () => {
            if ((__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('webworker') === 0) || (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('sharedworker') === 0)) { // Not available in Worker and Shared Worker
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Domain is not available', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                return null;
            }
            else {
                return __classPrivateFieldGet$3(this, _SWAC_Component__authentication, "f").getDomain();
            }
        };
        _SWAC_Component__removeComponentServiceAndBubble.set(this, (fullname) => {
            __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Services._internal.removeServices(JSON.stringify(fullname));
            if (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.getFullName()) { // it's null if root
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.call(null, 'removeComponentServiceAndBubble', null, fullname);
            }
        });
        _SWAC_Component__removeFromRegisteredEventList.set(this, (event) => {
            var i;
            for (i = __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f").length - 1; i >= 0; i--) {
                if (__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[i].name === event) {
                    __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f").splice(i, 1);
                }
            }
        });
        _SWAC_Component__getRegisteredEvent.set(this, (event) => {
            var item;
            for (item in __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")) {
                if (__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].name === event) {
                    return __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item];
                }
            }
            return null;
        });
        _SWAC_Component__getEventLevelAndCategory.set(this, (eventName) => {
            var eventLevel = {
                level: '',
                category: ''
            }, nestedMouseEventList = __classPrivateFieldGet$3(this, _SWAC_Component__supportedMouseEventList, "f").split(' ');
            if (nestedMouseEventList.indexOf(eventName) > -1) {
                // a message will be sent to the component to attach event to the document inside iFrame and propagated to all the inner components
                eventLevel.level = '_nested';
                eventLevel.category = 'MouseEvents';
            }
            return eventLevel;
        });
        _SWAC_Component__eventAdapter.set(this, (args) => {
            var evtObj = null, evt = null;
            // get event level and its category
            evt = __classPrivateFieldGet$3(this, _SWAC_Component__getEventLevelAndCategory, "f").call(this, args.type);
            // if the event is supported check the category and create the proper event object
            if (evt.level !== '') {
                switch (evt.category) {
                    case 'MouseEvents':
                        evtObj = document.createEvent('MouseEvents');
                        evtObj.initMouseEvent(args.type, args.bubbles, args.cancelable, null, args.detail, args.screenX, args.screenY, args.clientX, args.clientY, args.ctrlKey, args.altKey, args.shiftKey, args.metaKey, args.button, __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f").getIFrame());
                        break;
                }
            }
            evt = null;
            return evtObj;
        });
        _SWAC_Component__manageEvent.set(this, (args) => {
            var evt = null, i, regEvent = null;
            // get the event object from internal register
            regEvent = __classPrivateFieldGet$3(this, _SWAC_Component__getRegisteredEvent, "f").call(this, args.type);
            if (regEvent !== null) {
                // create the proper event object
                evt = __classPrivateFieldGet$3(this, _SWAC_Component__eventAdapter, "f").call(this, args);
                // add a custom property to the event object containing the this.#_swac Component instance
                evt.SWACComponent = this;
                if (regEvent.bubble === true) {
                    // fire the event
                    __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f").getIFrame().dispatchEvent(evt);
                }
                // if the event has been explicitly requested from the parent execute all callback functions
                if (regEvent.callback.length > 0) {
                    for (i = 0; i < regEvent.callback.length; i++) {
                        if (regEvent.callback[i]) {
                            regEvent.callback[i](evt);
                        }
                    }
                }
                // if the event is inherited from parent and not inserted from bubble, send a manageEvent message to it
                if (regEvent.inherited && !regEvent.insertFromBubble) {
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.call(null, 'manageEvent', [args]);
                }
                regEvent = null;
                evt = null;
            }
            else {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Unregistered event received.', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.Internal);
            }
        });
        _SWAC_Component__isMouseEventSupported.set(this, () => {
            if ((__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('webworker') === 0) || (__classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.indexOf('sharedworker') === 0)) { // Not available in Worker and Shared Worker
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Event management is not supported', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                return false;
            }
            return true;
        });
        _SWAC_Component__subscribeEvent.set(this, (callback, filters, ...rest) => {
            var arrayFilters, i, inherited = rest[0] ? rest[0] : false, // hidden parameter filled by parent to support mixed component's events propagation
            _callback, registeredEvent = null, evtLevel = { level: '' }, eventToEnable = [], retVal = false;
            // check for support
            if (!__classPrivateFieldGet$3(this, _SWAC_Component__isMouseEventSupported, "f").call(this)) {
                return false;
            }
            // old version component cannot manage events
            if ((__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.checkVersion(this.swacVersion, '1.1.0') <= 0)) {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Event management not available for \'' + this.name() + '\' component', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                return false;
            }
            if ((typeof callback !== 'function') && !inherited) {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Callback parameter must be a function', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                return false;
            }
            if (typeof callback !== 'function') {
                _callback = [];
            }
            else {
                _callback = [callback];
            }
            // array copy to always work with an array parameter
            if ((filters === '') || (filters === null) || (filters === undefined)) {
                arrayFilters = __classPrivateFieldGet$3(this, _SWAC_Component__supportedMouseEventList, "f").split(' ');
            }
            else {
                if (Array.isArray(filters)) {
                    arrayFilters = filters;
                }
                else {
                    if ((typeof filters) === 'string') {
                        arrayFilters = [filters];
                    }
                }
            }
            if (arrayFilters) {
                for (i = 0; i < arrayFilters.length; i++) {
                    // get the event object from internal register
                    registeredEvent = __classPrivateFieldGet$3(this, _SWAC_Component__getRegisteredEvent, "f").call(this, arrayFilters[i]);
                    // get event level and its category
                    evtLevel = __classPrivateFieldGet$3(this, _SWAC_Component__getEventLevelAndCategory, "f").call(this, arrayFilters[i]);
                    if (registeredEvent === null) {
                        // if the event is supported register the event at the appropriate level
                        if (evtLevel.level !== '') {
                            // event added to list of registered events
                            __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f").push({ name: arrayFilters[i], bubble: false, inherited: inherited, callback: _callback.slice(0) });
                            if (evtLevel.level === '_nested') {
                                // event added to enable list
                                eventToEnable.push(arrayFilters[i]);
                            }
                            if (!retVal) {
                                // at least one event has been successfully registered
                                retVal = true;
                            }
                        }
                        else {
                            __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log(arrayFilters[i] + ' event is not supported.', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                        }
                    }
                    else {
                        // only one record for a callback
                        if (registeredEvent.callback.indexOf(callback) === -1) {
                            registeredEvent.callback.push(callback);
                        }
                        if (!retVal) {
                            // at least one event has been successfully registered
                            retVal = true;
                        }
                        // local instance is removed
                        registeredEvent = null;
                    }
                }
            }
            // single postMessage call with enable list
            if (eventToEnable.length > 0) {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.call(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), 'enableComponentEvent', [eventToEnable, evtLevel.level]);
            }
            return retVal;
        });
        _SWAC_Component__unsubscribeEvent.set(this, (callback, ...rest) => {
            var evtLevel = { level: '' }, i, item, cbIndex, hiddenEventToDisable = rest[0] ? rest[0] : [], // hidden parameter filled by parent to support mixed component's events propagation
            registeredEvent, eventToDisable = [];
            // check for support
            if (!__classPrivateFieldGet$3(this, _SWAC_Component__isMouseEventSupported, "f").call(this)) {
                return;
            }
            if ((typeof callback !== 'function') && (hiddenEventToDisable.length === 0)) {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Callback parameter must be a function', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                return;
            }
            if (typeof callback === 'function') {
                // cycle all event records
                for (item in __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")) {
                    // if the event has callback
                    if (__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].callback.length > 0) {
                        // identify the specified callback
                        cbIndex = __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].callback.indexOf(callback);
                        // if found remove it
                        if (cbIndex !== -1) {
                            // remove specified callback
                            __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].callback.splice(cbIndex, 1);
                            if (__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].callback.length === 0 && !__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].insertFromBubble) {
                                // if no callback is present check if the event record is no more useful
                                if (!__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].inherited) {
                                    // get event level and its category
                                    evtLevel = __classPrivateFieldGet$3(this, _SWAC_Component__getEventLevelAndCategory, "f").call(this, __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].name);
                                    // event added to disable list
                                    eventToDisable.push(__classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f")[item].name);
                                }
                            }
                        }
                    }
                }
            }
            else {
                // nested event (created by parent) that needs to be disabled
                evtLevel = {
                    level: '_nested'
                };
                for (i = 0; i < hiddenEventToDisable.length; i++) {
                    // get the event object from internal register
                    registeredEvent = __classPrivateFieldGet$3(this, _SWAC_Component__getRegisteredEvent, "f").call(this, hiddenEventToDisable[i]);
                    if ((registeredEvent !== null) && !registeredEvent.insertFromBubble) {
                        eventToDisable.push(registeredEvent.name);
                    }
                }
            }
            if (eventToDisable.length > 0) {
                for (i = 0; i < eventToDisable.length; i++) {
                    // event is no longer necessary, it is removed from registered list
                    __classPrivateFieldGet$3(this, _SWAC_Component__removeFromRegisteredEventList, "f").call(this, eventToDisable[i]);
                }
                // single postMessage call with disable list
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.call(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), 'disableComponentEvent', [eventToDisable, evtLevel.level]);
            }
        });
        _SWAC_Component__bubbleEvent.set(this, (enable, filters) => {
            var arrayFilters, i, registeredEvent = null, evtLevel = null, eventToEnable = [], eventToDisable = [];
            // check for support
            if (!__classPrivateFieldGet$3(this, _SWAC_Component__isMouseEventSupported, "f").call(this)) {
                return;
            }
            if ((typeof enable) === 'boolean') {
                // array copy to always work with an array parameter
                if ((filters === '') || (filters === null) || (filters === undefined)) {
                    arrayFilters = __classPrivateFieldGet$3(this, _SWAC_Component__supportedMouseEventList, "f").split(' ');
                }
                else {
                    if (Array.isArray(filters)) {
                        arrayFilters = filters;
                    }
                    else {
                        if ((typeof filters) === 'string') {
                            arrayFilters = [filters];
                        }
                    }
                }
                if (arrayFilters) {
                    for (i = 0; i < arrayFilters.length; i++) {
                        // get the event object from internal register
                        registeredEvent = __classPrivateFieldGet$3(this, _SWAC_Component__getRegisteredEvent, "f").call(this, arrayFilters[i]);
                        // get event level and its category
                        evtLevel = __classPrivateFieldGet$3(this, _SWAC_Component__getEventLevelAndCategory, "f").call(this, arrayFilters[i]);
                        if (registeredEvent === null) {
                            // if the event is supported register the event at the appropriate level
                            if (evtLevel.level !== '') {
                                if (enable) {
                                    // event added to list of registered events
                                    __classPrivateFieldGet$3(this, _SWAC_Component__registeredEventList, "f").push({ name: arrayFilters[i], bubble: enable, inherited: false, callback: [], insertFromBubble: true });
                                    if (evtLevel.level === '_nested') {
                                        // event added to enable list
                                        eventToEnable.push(arrayFilters[i]);
                                    }
                                }
                            }
                            else {
                                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log(arrayFilters[i] + ' event is not supported.', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
                            }
                        }
                        else {
                            // event is already present, remove it if inserted from bubble
                            if (registeredEvent.insertFromBubble && (registeredEvent.callback.length === 0)) {
                                __classPrivateFieldGet$3(this, _SWAC_Component__removeFromRegisteredEventList, "f").call(this, arrayFilters[i]);
                                eventToDisable.push(arrayFilters[i]);
                            }
                            else {
                                // event is already present, bubble value is changed
                                registeredEvent.bubble = enable;
                                registeredEvent.insertFromBubble = true;
                            }
                            // local instance is removed
                            registeredEvent = null;
                        }
                    }
                }
                // single postMessage call with enable list
                if (evtLevel && eventToEnable.length > 0) {
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.call(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), 'enableComponentEvent', [eventToEnable, evtLevel.level]);
                }
                // single postMessage call with disable list
                if (evtLevel && eventToDisable.length > 0) {
                    __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.call(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), 'disableComponentEvent', [eventToDisable, evtLevel.level]);
                }
            }
            else {
                __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.log('Enable parameter is not valid', __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Logging.Level.External);
            }
        }
        /**
        * Component's fullname
        *
        * @method fullname
        * @return {String} returns the fullname of the component
        */
        );
        /**
        * Component's fullname
        *
        * @method fullname
        * @return {String} returns the fullname of the component
        */
        this.fullname = () => {
            var fullNameArray = __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f")._internal.Utils.getFullName();
            if (!fullNameArray) {
                fullNameArray = ['<root>'];
            }
            fullNameArray.push(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"));
            return JSON.stringify(fullNameArray);
        };
        /**
         * Checks if the component has an user interface
         *
         * @method hasUI
         * @return {Boolean} returns if the component has UI
         */
        this.hasUI = () => { return __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").flavor.toLowerCase() === 'ui'; };
        /**
        * Provides methods to access to Component events
        *
        * @property onMouseEvents
        * @return {object} returns the onMouseEvents object
        */
        this.onMouseEvents = {
            /**
            * Subscribe a function to one or more events
            *
            * @method subscribe
            * @param {Function} callback function to call
            * @param {Object} filters one or more event names, if empty the callback is subscribed to all the supported events
            * @return {Boolean} subscribe response
            */
            subscribe: __classPrivateFieldGet$3(this, _SWAC_Component__subscribeEvent, "f"),
            /**
            * Unsubscribe a function from event management
            *
            * @method unsubscribe
            * @param {Function} callback function to remove
            */
            unsubscribe: __classPrivateFieldGet$3(this, _SWAC_Component__unsubscribeEvent, "f"),
            /**
            * Set bubble value for one or more events
            *
            * @method bubble
            * @param {Boolean} enable bubble value
            * @param {Object} filters one or more event names, if empty the bubble is set to all the supported events
            */
            bubble: __classPrivateFieldGet$3(this, _SWAC_Component__bubbleEvent, "f")
        };
        /**
        * Provides access to component APIs: methods and events
        *
        * @property proxy
        * @type object
        */
        this.proxy = __classPrivateFieldGet$3(this, _SWAC_Component__proxy, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__swac, SWACInstance, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__id, __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Guid.generate(), "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__onReady, new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Eventing.Publisher)('onReady'), "f");
        this.transaction = new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").DPC.Transaction)(__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f"), this);
        this.onReady = __classPrivateFieldGet$3(this, _SWAC_Component__onReady, "f").event;
        __classPrivateFieldSet$2(this, _SWAC_Component__name, name, "f");
        this.dpc = null;
        this.status = null;
        this.interfaces = null;
        __classPrivateFieldSet$2(this, _SWAC_Component__internalName, iframe.name, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__iframe, iframe, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__type, type, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__settings, settings, "f"); // Original settings property bag
        this._lastUrl = ((lastUrl !== '') && (lastUrl !== null) && (lastUrl !== undefined)) ? lastUrl : (typeof iframe.getIFrame === 'function') ? iframe.getIFrame().src : iframe.src;
        __classPrivateFieldSet$2(this, _SWAC_Component__addDpcValues, ((typeof __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f") !== 'undefined') && (typeof __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").addDpcValues !== 'undefined')) ? __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").addDpcValues : __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.Container.Behaviors.AddDpcValues, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__activateRemoveOnRedirect, ((typeof __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f") !== 'undefined') && (typeof __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").activateRemoveOnRedirect !== 'undefined')) ? __classPrivateFieldGet$3(this, _SWAC_Component__settings, "f").activateRemoveOnRedirect : __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.Container.Behaviors.ActivateRemoveOnRedirect, "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__containerOnReadyEvent, rest[0], "f");
        __classPrivateFieldSet$2(this, _SWAC_Component__authentication, new (__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Authentication)(__classPrivateFieldGet$3(this, _SWAC_Component__swac, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f")), "f");
        this._internal = {
            beginExpose: __classPrivateFieldGet$3(this, _SWAC_Component__beginExpose, "f"),
            close: __classPrivateFieldGet$3(this, _SWAC_Component__close, "f"),
            fire: __classPrivateFieldGet$3(this, _SWAC_Component__fire, "f"),
            dpcChanged: __classPrivateFieldGet$3(this, _SWAC_Component__dpcChanged, "f"),
            fireOnTransaction: __classPrivateFieldGet$3(this, _SWAC_Component__fireOnTransaction, "f"),
            beginHandshake: __classPrivateFieldGet$3(this, _SWAC_Component__beginHandshake, "f"),
            tlsMessage: __classPrivateFieldGet$3(this, _SWAC_Component__tlsMessage, "f"),
            beginRequestInterface: __classPrivateFieldGet$3(this, _SWAC_Component__beginRequestInterface, "f"),
            beginRequestService: __classPrivateFieldGet$3(this, _SWAC_Component__beginRequestService, "f"),
            callService: __classPrivateFieldGet$3(this, _SWAC_Component__callService, "f"),
            checkComponent: __classPrivateFieldGet$3(this, _SWAC_Component__checkComponent, "f"),
            setCurrentUrl: __classPrivateFieldGet$3(this, _SWAC_Component_instances, "m", _SWAC_Component__setCurrentUrl),
            getCurrentUrl: __classPrivateFieldGet$3(this, _SWAC_Component__getCurrentUrl, "f"),
            iframe: __classPrivateFieldGet$3(this, _SWAC_Component__iframe, "f"),
            lastIsDirtyValue: __classPrivateFieldGet$3(this, _SWAC_Component__lastIsDirtyValue, "f"),
            manageEvent: __classPrivateFieldGet$3(this, _SWAC_Component__manageEvent, "f"),
            getRegisteredEvent: __classPrivateFieldGet$3(this, _SWAC_Component__getRegisteredEvent, "f"),
            removeComponentServiceAndBubble: __classPrivateFieldGet$3(this, _SWAC_Component__removeComponentServiceAndBubble, "f"),
            setTransactionId: __classPrivateFieldGet$3(this, _SWAC_Component__setTransactionId, "f"),
            setTransactionState: __classPrivateFieldGet$3(this, _SWAC_Component__setTransactionState, "f"),
            getPublicNode: __classPrivateFieldGet$3(this, _SWAC_Component__getPublicNode, "f")
        };
    }
}
_SWAC_Component__swac = new WeakMap(), _SWAC_Component__rootnode = new WeakMap(), _SWAC_Component__name = new WeakMap(), _SWAC_Component__internalName = new WeakMap(), _SWAC_Component__iframe = new WeakMap(), _SWAC_Component__type = new WeakMap(), _SWAC_Component__settings = new WeakMap(), _SWAC_Component__addDpcValues = new WeakMap(), _SWAC_Component__activateRemoveOnRedirect = new WeakMap(), _SWAC_Component__containerOnReadyEvent = new WeakMap(), _SWAC_Component__lastIsDirtyValue = new WeakMap(), _SWAC_Component__visibility = new WeakMap(), _SWAC_Component__dirty = new WeakMap(), _SWAC_Component__onReady = new WeakMap(), _SWAC_Component__supportedMouseEventList = new WeakMap(), _SWAC_Component__registeredEventList = new WeakMap(), _SWAC_Component__privateDpc = new WeakMap(), _SWAC_Component__authentication = new WeakMap(), _SWAC_Component__proxy = new WeakMap(), _SWAC_Component__eventPublishers = new WeakMap(), _SWAC_Component__id = new WeakMap(), _SWAC_Component__beginRequestInterface = new WeakMap(), _SWAC_Component__beginRequestService = new WeakMap(), _SWAC_Component__callService = new WeakMap(), _SWAC_Component__checkComponent = new WeakMap(), _SWAC_Component__createForwarder = new WeakMap(), _SWAC_Component__setTransactionId = new WeakMap(), _SWAC_Component__setTransactionState = new WeakMap(), _SWAC_Component__fireOnTransaction = new WeakMap(), _SWAC_Component__getPublicNode = new WeakMap(), _SWAC_Component__beginExpose = new WeakMap(), _SWAC_Component__fire = new WeakMap(), _SWAC_Component__dpcChanged = new WeakMap(), _SWAC_Component__close = new WeakMap(), _SWAC_Component__beginHandshake = new WeakMap(), _SWAC_Component__tlsMessage = new WeakMap(), _SWAC_Component__getCurrentUrl = new WeakMap(), _SWAC_Component__removeComponentServiceAndBubble = new WeakMap(), _SWAC_Component__removeFromRegisteredEventList = new WeakMap(), _SWAC_Component__getRegisteredEvent = new WeakMap(), _SWAC_Component__getEventLevelAndCategory = new WeakMap(), _SWAC_Component__eventAdapter = new WeakMap(), _SWAC_Component__manageEvent = new WeakMap(), _SWAC_Component__isMouseEventSupported = new WeakMap(), _SWAC_Component__subscribeEvent = new WeakMap(), _SWAC_Component__unsubscribeEvent = new WeakMap(), _SWAC_Component__bubbleEvent = new WeakMap(), _SWAC_Component_instances = new WeakSet(), _SWAC_Component__beginCall = function _SWAC_Component__beginCall(method, args) {
    return __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Communication._internal.beginCall(__classPrivateFieldGet$3(this, _SWAC_Component__internalName, "f"), __classPrivateFieldGet$3(this, _SWAC_Component__swac, "f").Config.TimeOuts.Proxy.Functions, 'call', [method, args]);
}, _SWAC_Component__setCurrentUrl = function _SWAC_Component__setCurrentUrl(lastUrl) {
    this._lastUrl = lastUrl;
};

function componentBoxFactory(SWACInstance) {
    let SWAC = SWACInstance;
    return class SWAC_ComponentBox {
        constructor(arg) {
            this.self = this;
            this.frame = null;
            this.mode = null;
            this.loadCallbck = null;
            this.arg = arg;
            this.parent = arg.parent ? arg.parent : document.body;
            this.source = arg.source;
            this.settings = arg.settings;
            if (this.settings.flavor.toLowerCase() === 'webworker') {
                this.mode = 'worker';
            }
            else if (this.settings.flavor.toLowerCase() === 'webworkermodule') {
                this.mode = 'workerModule';
            }
            else if (this.settings.flavor.toLowerCase() === 'sharedworker') {
                this.mode = 'sWorker';
            }
            else if (this.settings.flavor.toLowerCase() === 'sharedworkermodule') {
                this.mode = 'sWorkerModule';
            }
            else {
                this.mode = 'iframe';
            }
            this.name = '<' + arg.name + '>_' + SWAC.Guid.generate();
            this.realName = arg.name;
            if (this.mode === 'iframe') {
                this.frame = document.createElement('iframe');
                this.frame.src = this.source;
                this.frame.frameBorder = 0;
                this.frame.name = this.name;
                if (this.settings.allowFullscreen) {
                    this.frame.allowFullscreen = true;
                }
                this.frame.style.position = 'absolute';
                this.frame.SWACLoaded = false;
                if ((this.settings.flavor.toLowerCase() !== 'ui') && (!this.settings.left || !this.settings.top)) {
                    this.settings.left = '0px';
                    this.settings.top = '0px';
                }
                else {
                    this.frame.style.left = this.settings.left;
                    this.frame.style.top = this.settings.top;
                }
                if (this.settings.reserveSpace) {
                    this.frame.style.width = this.settings.width;
                    this.frame.style.height = this.settings.height;
                    this.frame.style.visibility = 'hidden';
                }
                else {
                    this.frame.style.width = '0px';
                    this.frame.style.height = '0px';
                    this.frame.style.display = 'none';
                }
            }
            if (this.mode === 'iframe') {
                this["show"] = function (visible) {
                    if (this.settings.reserveSpace) {
                        this.frame.style.visibility = visible ? 'visible' : 'hidden';
                    }
                    else {
                        this.frame.style.width = (visible ? this.settings.width : '0px');
                        this.frame.style.height = (visible ? this.settings.height : '0px');
                        this.frame.style.display = (visible ? 'block' : 'none');
                    }
                };
                this["setPosition"] = function (left, top, width, height) {
                    this.frame.style.left = left;
                    this.frame.style.top = top;
                    this.frame.style.width = width;
                    this.frame.style.height = height;
                };
                this["getPosition"] = function () {
                    return {
                        left: this.frame.style.left,
                        top: this.frame.style.top,
                        width: this.frame.style.width,
                        height: this.frame.style.height
                    };
                };
            }
        }
        setIframeAttribute(name, value) {
            if (this.frame instanceof HTMLIFrameElement) {
                this.frame.setAttribute(name, value);
            }
        }
        checkLoadStatus() {
            if (typeof this.frame.SWACLoaded !== 'boolean' || this.frame.SWACLoaded === false) {
                // Component creation
                this.frame.SWACLoaded = true;
                return true;
            }
            return false;
        }
        onError(callbck) {
            if (this.mode === 'iframe') {
                this.frame.addEventListener('error', callbck);
            }
        }
        getIFrame() {
            return this.frame;
        }
        onLoad(callbck) {
            if ((this.mode === 'worker') || (this.mode === 'sWorker') || (this.mode === 'workerModule') || (this.mode === 'sWorkerModule')) {
                this.loadCallbck = callbck;
            }
            else if (this.mode === 'iframe') {
                this.frame.addEventListener('load', () => {
                    callbck(this.self);
                }, false);
            }
        }
        ;
        create() {
            if (this.mode === 'iframe') {
                this.parent.appendChild(this.frame);
            }
            else if ((this.mode === 'worker') || (this.mode === 'workerModule')) {
                try {
                    this.frame = (this.mode === 'worker') ? (new Worker(this.source)) : (new Worker(this.source, { type: 'module' }));
                    this.frame.name = this.arg.name;
                    this.frame.src = this.source;
                    this.frame.onmessage = function (message) {
                        SWACInstance.Communication._internal.receiveMessage.call(this, message);
                    };
                }
                catch (e) {
                    this.frame = {
                        SWACLoaded: false,
                        terminate: function () { }
                    };
                    SWAC.Logging.log('Worker creation error: ' + e, SWAC.Logging.Level.Internal);
                }
                if (this.loadCallbck) {
                    this.loadCallbck(this.self);
                }
            }
            else if ((this.mode === 'sWorker') || (this.mode === 'sWorkerModule')) {
                try {
                    if (this.mode === 'sWorker') {
                        this.frame = new SharedWorker(this.source).port;
                    }
                    else if (this.mode === 'sWorkerModule') {
                        this.frame = new SharedWorker(this.source, { type: 'module' }).port;
                    }
                    this.frame.start();
                    this.frame.name = this.arg.name;
                    this.frame.src = this.source;
                    this.frame.onmessage = function (message) {
                        SWACInstance.Communication._internal.receiveMessage.call(this, message);
                    };
                }
                catch (e) {
                    this.frame = {
                        SWACLoaded: false,
                        close: function () { }
                    };
                    SWAC.Logging.log('SharedWorker creation error: ' + e, SWAC.Logging.Level.Internal);
                }
                if (this.loadCallbck) {
                    this.loadCallbck(this.self);
                }
            }
        }
        destroy() {
            if (this.mode === 'iframe') {
                this.frame.src = 'about:blank';
                try {
                    this.parent.removeChild(this.frame);
                }
                catch (e) {
                    SWAC.Logging.log('onLoadErrorCallback of iframe exception: ' + e, SWAC.Logging.Level.Internal);
                }
            }
            else if ((this.mode === 'worker') || (this.mode === 'workerModule')) {
                this.frame.onmessage = null;
                this.frame.terminate();
            }
            else if ((this.mode === 'sWorker') || (this.mode === 'sWorkerModule')) {
                this.frame.onmessage = null;
                this.frame.close();
            }
        }
    };
}

class SingletonMO {
    constructor() {
        this.componentCounter = 0;
        this._observer = null;
        this.clbkList = [];
    }
    static getInstance() {
        let SWACMutator = Symbol.for('SWACMutator');
        if (typeof globalThis[SWACMutator] !== 'object') {
            globalThis[SWACMutator] = new SingletonMO();
        }
        return globalThis[SWACMutator];
    }
    registerMO(clbk) {
        this.clbkList.push(clbk);
    }
    unregisterMO(clbk) {
        let pos = this.clbkList.indexOf(clbk);
        if (pos != -1) {
            this.clbkList.splice(pos, 1);
        }
    }
    start() {
        this.componentCounter++;
        this.checkStatus();
    }
    stop() {
        this.componentCounter--;
        this.checkStatus();
    }
    checkStatus() {
        if (window && window['MutationObserver']) {
            if (this.componentCounter > 0 && this._observer === null) {
                this._observer = new MutationObserver((mutation) => {
                    let removedSwacIFrames = [];
                    mutation.forEach((singleMutation) => {
                        if (singleMutation.removedNodes.length > 0) {
                            singleMutation.removedNodes.forEach((node) => {
                                if (node.tagName === 'IFRAME') {
                                    if (typeof node.SWACLoaded === 'boolean') {
                                        removedSwacIFrames.push(node);
                                    }
                                }
                                else if (node.tagName === "SWAC-COMPONENT") {
                                    removedSwacIFrames.push({ node: node, type: 'WebComponent' });
                                }
                                else if (node.childNodes.length > 0) {
                                    [...node.querySelectorAll('IFRAME')].forEach((removedIFrame) => {
                                        if (typeof removedIFrame.SWACLoaded === 'boolean') {
                                            removedSwacIFrames.push(removedIFrame);
                                        }
                                    });
                                    [...node.querySelectorAll('SWAC-COMPONENT')].forEach((removedNode) => {
                                        removedSwacIFrames.push({ node: removedNode, type: 'WebComponent' });
                                    });
                                }
                            });
                        }
                    });
                    if (removedSwacIFrames.length > 0) {
                        this.clbkList.forEach(x => x(removedSwacIFrames));
                    }
                    removedSwacIFrames = null;
                });
                this._observer.observe(document.body, { childList: true, subtree: true });
            }
            else if (this.componentCounter <= 0 && this._observer !== null) {
                if (this._observer !== null) {
                    this._observer.disconnect();
                    this._observer = null;
                }
            }
        }
    }
}
var Mutator = SingletonMO.getInstance();

var __classPrivateFieldSet$1 = (undefined && undefined.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet$2 = (undefined && undefined.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SWAC_Container__swac, _SWAC_Container__language, _SWAC_Container__componentRemovalInProgress, _SWAC_Container__onFailure, _SWAC_Container__onCreated, _SWAC_Container__onRemoved, _SWAC_Container__onReady, _SWAC_Container__componentClass, _SWAC_Container__observer, _SWAC_Container__beginCloseCalls, _SWAC_Container__publicRegistry, _SWAC_Container__creationRegistry, _SWAC_Container__status, _SWAC_Container__getCmpList, _SWAC_Container__removeComponent, _SWAC_Container__beginCreateIFrame, _SWAC_Container__fireOnFailure, _SWAC_Container__isSWACComponent, _SWAC_Container__checkIframe, _SWAC_Container__internalBeginCreate, _SWAC_Container__setComponentInternalStatusInBag, _SWAC_Container__updateContainerDirtyState, _SWAC_Container__setComponentInternalStatus, _SWAC_Container__getComponentInternalStatus, _SWAC_Container__findAndRemoveComponentfromList, _SWAC_Container__compDisappears, _SWAC_Container__identify, _SWAC_Container__accept, _SWAC_Container__discardComponent;
class SWAC_Container {
    constructor(SWAC) {
        _SWAC_Container__swac.set(this, null);
        _SWAC_Container__language.set(this, globalThis.navigator.language);
        _SWAC_Container__componentRemovalInProgress.set(this, false);
        _SWAC_Container__onFailure.set(this, null);
        _SWAC_Container__onCreated.set(this, null);
        _SWAC_Container__onRemoved.set(this, null);
        _SWAC_Container__onReady.set(this, null);
        _SWAC_Container__componentClass.set(this, null);
        _SWAC_Container__observer.set(this, null);
        _SWAC_Container__beginCloseCalls.set(this, {});
        _SWAC_Container__publicRegistry.set(this, {}); // Holds successfully created components only
        _SWAC_Container__creationRegistry.set(this, {}); // Used during hand-shake only
        _SWAC_Container__status.set(this, null);
        _SWAC_Container__getCmpList.set(this, (filter) => {
            var found = [], i = 0, entry = null;
            if (filter && filter.name) {
                return __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f")._internal.Utils.getRealComponentName(filter.name)];
            }
            else {
                for (entry in __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")) {
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f").hasOwnProperty(entry)) {
                        found.push(__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry]);
                    }
                }
                if (filter && filter.dirty) {
                    for (i = found.length - 1; i >= 0; i--) {
                        if (found[i] && found[i]._internal.lastIsDirtyValue !== filter.dirty) {
                            found.splice(i, 1);
                        }
                    }
                }
                return found;
            }
        });
        _SWAC_Container__removeComponent.set(this, (name, iframe, reason) => {
            var localCmpName = __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f")._internal.Utils.getFullName() || ['<root>'], shortName = __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f")._internal.Utils.getRealComponentName(name), cmp = __classPrivateFieldGet$2(this, _SWAC_Container__getCmpList, "f").call(this, { name: name });
            if (cmp) {
                if (iframe) {
                    __classPrivateFieldSet$1(this, _SWAC_Container__componentRemovalInProgress, true, "f");
                    iframe.destroy();
                    iframe = null;
                }
                reason = reason ? reason : '';
                localCmpName.push(name);
                cmp._internal.removeComponentServiceAndBubble(localCmpName);
                __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Communication._internal.cleanCallbacks(name);
                if (cmp.transaction.isSupported() && cmp.transaction.isActive()) {
                    cmp.transaction.cancel(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(17013));
                }
                delete __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[shortName];
                cmp = null;
                __classPrivateFieldGet$2(this, _SWAC_Container__onRemoved, "f").notify({ name: shortName, fullname: name, reason: reason }, true);
            }
        });
        _SWAC_Container__beginCreateIFrame.set(this, (arg) => {
            var defer = new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Defer)(), iframe = null, callBackOnLoadIframe = null;
            let cbxClass = componentBoxFactory(__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f"));
            iframe = new cbxClass(arg);
            __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[arg.name].iframe = iframe;
            callBackOnLoadIframe = (cmpBox) => {
                if (!cmpBox) {
                    defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13005));
                    return;
                }
                if (__classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[cmpBox.realName] || __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[cmpBox.realName]) {
                    if (cmpBox.checkLoadStatus()) {
                        // Component creation
                        defer.fulfill(cmpBox);
                    }
                    else {
                        if (__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[cmpBox.realName]) {
                            if (cmpBox.removeOnRedirect) {
                                __classPrivateFieldGet$2(this, _SWAC_Container__removeComponent, "f").call(this, cmpBox.realName, cmpBox, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(15003));
                            }
                            else {
                                cmpBox.setIframeAttribute('redirect-detected', 'true');
                            }
                            __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Redirect detected in component ' + cmpBox.realName + '.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                        }
                    }
                }
            };
            iframe.onLoad(callBackOnLoadIframe);
            iframe.onError((e) => {
                var target = e.target ? e.target : e.srcElement;
                if (target.SWACLoaded) {
                    callBackOnLoadIframe(e);
                }
                else {
                    defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(11014));
                }
                __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Error in ComponentBox onError for ' + target.name + '.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.Internal);
            });
            iframe.create();
            return defer.promise;
        });
        _SWAC_Container__fireOnFailure.set(this, (name, phase, reason, async) => {
            let realName = __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f")._internal.Utils.getRealComponentName(name);
            __classPrivateFieldGet$2(this, _SWAC_Container__onFailure, "f").notify({
                name: realName,
                fullname: (name !== realName) ? name : undefined,
                details: { phase: phase, reason: reason }
            }, async);
        });
        _SWAC_Container__isSWACComponent.set(this, (relatedComponent) => {
            return (relatedComponent instanceof __classPrivateFieldGet$2(this, _SWAC_Container__componentClass, "f"));
        });
        _SWAC_Container__checkIframe.set(this, (name) => {
            var relatedComponent = this._internal.getCmpList({ name: name }), iFrameList = null;
            if (!(relatedComponent instanceof __classPrivateFieldGet$2(this, _SWAC_Container__componentClass, "f"))) {
                return false;
            }
            if ((typeof Worker !== 'undefined') && (relatedComponent._internal.iframe.getIFrame() instanceof Worker)) {
                relatedComponent = null;
                return true;
            }
            if ((typeof SharedWorker !== 'undefined') && (relatedComponent._internal.iframe.getIFrame() instanceof MessagePort)) {
                relatedComponent = null;
                return true;
            }
            iFrameList = document.querySelectorAll('iframe[name="' + relatedComponent._internal.iframe.getIFrame().name + '"]');
            relatedComponent = null;
            if (iFrameList.length === 1) {
                iFrameList = null;
                return true;
            }
            // wecComponent shadow DOM support
            let wcList = document.getElementsByTagName('swac-component');
            for (let elem of wcList) {
                if (name.indexOf('<') !== -1) {
                    // communication call
                    if (name.indexOf('<' + elem.getAttribute('name') + '>') !== -1) {
                        return true;
                    }
                }
                else {
                    // creation phase (check for existing name)
                    if (elem.swacComponent && elem.fullName.indexOf(name) !== -1) {
                        return true;
                    }
                }
            }
            // wecComponent shadow DOM support
            return false;
        }
        /**
         * Creates a SWAC component or a series of SWAC components
         *
         * @method beginCreate
         * @param {object} args one or more components to create
         * @return {object} an object defer.promise
         */
        );
        /**
         * Creates a SWAC component or a series of SWAC components
         *
         * @method beginCreate
         * @param {object} args one or more components to create
         * @return {object} an object defer.promise
         */
        this.beginCreate = (argsComponent) => {
            const promises = [];
            var defer = new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Defer)();
            if (Array.isArray(argsComponent)) {
                argsComponent.forEach((element) => {
                    promises.push(__classPrivateFieldGet$2(this, _SWAC_Container__internalBeginCreate, "f").call(this, element));
                });
            }
            else {
                promises.push(__classPrivateFieldGet$2(this, _SWAC_Container__internalBeginCreate, "f").call(this, argsComponent));
            }
            Promise.allSettled(promises).
                then((results) => {
                var resultArray = [];
                var bFail = false;
                results.forEach((elem) => {
                    if (elem.status === 'fulfilled') {
                        resultArray.push({ name: elem.value.name, fullname: elem.value.iframe.name });
                    }
                    else {
                        bFail = true;
                        if (elem.reason.data) {
                            if (typeof elem.reason.data === 'object') {
                                resultArray.push({
                                    name: elem.reason.data.name,
                                    fullname: elem.reason.data.fullname,
                                    result: {
                                        message: elem.reason.message,
                                        reasonCode: elem.reason.reasonCode
                                    }
                                });
                            }
                            else if (typeof elem.reason.data === 'string') {
                                resultArray.push({
                                    name: elem.reason.data,
                                    fullname: undefined,
                                    result: {
                                        message: elem.reason.message,
                                        reasonCode: elem.reason.reasonCode
                                    }
                                });
                            }
                        }
                    }
                });
                if (bFail) {
                    defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13006, resultArray));
                }
                else {
                    defer.fulfill(resultArray);
                }
            });
            return defer.promise;
        };
        _SWAC_Container__internalBeginCreate.set(this, (argsComponent) => {
            // Check what kind of argument we got:
            //  - Array, that is a bunch of components. (Even nested arrays are fine)
            //  - object, that is a single component
            //  - anything else (int, string) is not valid
            var defer = new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Defer)(), args = Array.isArray(argsComponent) ? argsComponent[0] : argsComponent, checkSource = () => {
                var _iframe = document.createElement('iframe');
                _iframe.src = args.source;
                if (_iframe.src === window.location.href) {
                    __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Error during component creation: Source ' + args.source + ' is already used by container.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                    _iframe = null;
                    return false;
                }
                _iframe = null;
                return true;
            };
            // In case of object, start ducktyping
            if ((args !== null) && (typeof args === 'object')) {
                if (__classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name] || __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[args.name]) {
                    if (!__classPrivateFieldGet$2(this, _SWAC_Container__checkIframe, "f").call(this, args.name)) {
                        __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Warning during component creation: ' + args.name + ' is already defined but its integrity is compromised.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                        __classPrivateFieldGet$2(this, _SWAC_Container__fireOnFailure, "f").call(this, args.name, 'integrityCheck', 'Component integrity is compromised', false);
                        this._internal.remove(args.name, null, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(15005));
                        defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13003, args.name));
                        return defer.promise;
                    }
                    else {
                        __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Error during component creation: ' + args.name + ' is already defined.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                        __classPrivateFieldGet$2(this, _SWAC_Container__fireOnFailure, "f").call(this, args.name, 'creation', 'Component already present in registry', true);
                        defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13003, args.name));
                        return defer.promise;
                    }
                }
                if (!args.source || !args.name) {
                    if (!args.name) {
                        __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Error during component creation: Name is missing.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                    }
                    if (!args.source) {
                        __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Error during component creation: Source is missing.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                    }
                    defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13008, { name: args.name, fullname: undefined }));
                    return defer.promise;
                }
                if (!checkSource()) {
                    defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13008, { name: args.name, fullname: undefined }));
                    return defer.promise;
                }
                if (!args.settings) {
                    args.settings = {};
                }
                if (!args.settings.flavor) {
                    args.settings.flavor = 'ui';
                }
                __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name] = {
                    name: args.name,
                    type: args.type,
                    secret: args.secret,
                    state: 'pending',
                    settings: args.settings,
                    promise: defer,
                    lastUrl: ''
                };
                __classPrivateFieldGet$2(this, _SWAC_Container__beginCreateIFrame, "f").call(this, args).then(
                // onSuccess: iframe got created, there should arrive a boot-message before time-out
                (iframe) => {
                    var timeoutHandler = () => {
                        if (__classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name] && (__classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name].state === 'pending')) {
                            let fullname = __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name].iframe.name;
                            __classPrivateFieldSet$1(this, _SWAC_Container__componentRemovalInProgress, true, "f");
                            iframe.destroy();
                            __classPrivateFieldGet$2(this, _SWAC_Container__fireOnFailure, "f").call(this, fullname, 'creation', 'Timeout in beginCreateIframe', true);
                            __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Time-out during creation: ' + args.name, __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                            __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name].promise.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13007, { name: args.name, fullname: fullname }));
                            delete __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name];
                        }
                    };
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name]) {
                        if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                            __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[args.name].timeout = window.setTimeout(timeoutHandler, __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Create);
                        }
                    }
                }, function (reason) {
                    defer.reject(reason);
                });
                return defer.promise;
            }
            defer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13008, { name: undefined, fullname: undefined }));
            return defer.promise;
        });
        _SWAC_Container__setComponentInternalStatusInBag.set(this, (bag, component, oldValue) => {
            var failCallback, closeFlag = true, cleanCount = 0, i = 0, isDirty;
            failCallback = () => {
                return (reason) => {
                    if (reason.reasonCode !== 11005 || !bag.closeOnCleanUpTimeOut) {
                        bag.beginCloseDeferer.reject(reason);
                        if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                            window.clearTimeout(bag.beginCloseTimer);
                        }
                        delete __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[bag.guid];
                    }
                };
            };
            if (component._internal.lastIsDirtyValue && !oldValue && bag.closingBroadcast) {
                component.beginCleanUpRequest().then(null, failCallback());
            }
            if (component._internal.lastIsDirtyValue === false) {
                for (i = 0; i < bag.closingComponents.length; i++) {
                    if (bag.closingComponents[i].component !== null) {
                        isDirty = bag.closingComponents[i].component._internal.lastIsDirtyValue;
                        if (isDirty) {
                            if (bag.closingBroadcast) {
                                closeFlag = false;
                            }
                        }
                        else {
                            cleanCount++;
                        }
                        if (cleanCount === bag.closingComponents.length) {
                            bag.loopInterrupted = false;
                        }
                    }
                }
                if ((bag.closingBroadcast && closeFlag) || (!bag.closingBroadcast && !bag.loopInterrupted)) {
                    for (i = 0; i < bag.closingComponents.length; i++) {
                        if (bag.closingComponents[i].component !== null) {
                            bag.closingComponents[i].component.beginRemove();
                        }
                    }
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                        window.clearTimeout(bag.beginCloseTimer);
                    }
                }
            }
        }
        /**
        * Returns component instance
        *
        * @method get
        * @param {object} filter by name, guid and fullname returns an instance
        * @return {object} a SWAC.Component or undefined if not found
        */
        );
        /**
       * Creates a SWAC component and returns it
       *
       * @method beginCreateAndGet
       * @param {object} component to create
       * @return {object} an object defer.promise containing the component
       */
        this.beginCreateAndGet = (args) => {
            let promise = new Promise((resolve, reject) => {
                this.beginCreate(args).then(() => {
                    let funct;
                    let unsubEvent = () => {
                        this.onReady.unsubscribe(funct);
                        this.onRemoved.unsubscribe(funct_remove_fail);
                        this.onFailure.unsubscribe(funct_remove_fail);
                    };
                    let funct_remove_fail = (evt) => {
                        if (args.name === evt.data.name) {
                            unsubEvent();
                            if (typeof globalThis.SWAC !== 'undefined' &&
                                globalThis.SWAC !== null &&
                                typeof globalThis.SWAC.version === 'string' &&
                                globalThis.SWAC.version.split(".")[0] === '1') {
                                //old version detected
                                reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(40000));
                                return;
                            }
                            let reason = evt.data.hasOwnProperty("details") ? /*failure*/ evt.data.details.reason : /*remove*/ evt.data.reason;
                            reject(reason);
                        }
                    };
                    this.onReady.subscribe(funct = (evt) => {
                        if (args.name === evt.data.name) {
                            unsubEvent();
                            let cmp = this.get({ name: evt.data.name });
                            resolve(cmp);
                            cmp = null;
                        }
                    });
                    this.onRemoved.subscribe(funct_remove_fail);
                    this.onFailure.subscribe(funct_remove_fail);
                }).catch(function (err) {
                    reject(err);
                });
            });
            promise.catch(function () { });
            return promise;
        };
        _SWAC_Container__updateContainerDirtyState.set(this, () => {
            var res = false, components = this._internal.getCmpList({ dirty: true });
            if (components.length > 0) {
                res = true;
            }
            components = null;
            __classPrivateFieldGet$2(this, _SWAC_Container__status, "f").set('Owner', 'isDirty', res, 'boolean');
        });
        _SWAC_Container__setComponentInternalStatus.set(this, (name, privateStatus) => {
            var component = this._internal.getCmpList({ name: name }), oldValue, bagIt, bag;
            if (component) {
                oldValue = component._internal.lastIsDirtyValue;
                component._internal.lastIsDirtyValue = privateStatus;
                if (oldValue === privateStatus) {
                    component = null;
                    return;
                }
                __classPrivateFieldGet$2(this, _SWAC_Container__updateContainerDirtyState, "f").call(this);
                for (bagIt in __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")) {
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f").hasOwnProperty(bagIt)) {
                        bag = __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[bagIt];
                        if (bag.closingComponentsNames.indexOf(name, 0) > -1) {
                            __classPrivateFieldGet$2(this, _SWAC_Container__setComponentInternalStatusInBag, "f").call(this, bag, component, oldValue);
                        }
                    }
                }
                component = null;
            }
        });
        _SWAC_Container__getComponentInternalStatus.set(this, (name) => {
            let component = this._internal.getCmpList({ name: name }), lastIsDirtyValue = false;
            if (component) {
                lastIsDirtyValue = component._internal.lastIsDirtyValue;
                component = null;
                return lastIsDirtyValue;
            }
            throw new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Exception)(1001);
        });
        _SWAC_Container__findAndRemoveComponentfromList.set(this, (componentName, bag) => {
            var i;
            for (i = 0; i < bag.closingComponents.length; i++) {
                if (bag.closingComponents[i].name === componentName) {
                    bag.closingComponents.splice(i, 1);
                    return true;
                }
            }
            return false;
        });
        _SWAC_Container__compDisappears.set(this, (event) => {
            var bagIt, bag, components;
            // Management of bags inside beginClose list
            for (bagIt in __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")) {
                if (__classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f").hasOwnProperty(bagIt)) {
                    bag = __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[bagIt];
                    if (bag.closingComponentsNames.indexOf(event.data.name, 0) > -1) {
                        if (__classPrivateFieldGet$2(this, _SWAC_Container__findAndRemoveComponentfromList, "f").call(this, event.data.name, bag)) {
                            if (bag.closingComponents.length === 0) {
                                bag.beginCloseDeferer.fulfill();
                                delete __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[bag.guid];
                            }
                        }
                    }
                }
            }
            // MutationObserver disconnect
            components = this._internal.getCmpList();
            if (components && components.length === 0) {
                if (__classPrivateFieldGet$2(this, _SWAC_Container__observer, "f") !== null) {
                    Mutator.stop();
                    __classPrivateFieldSet$1(this, _SWAC_Container__observer, null, "f");
                }
            }
            components = null;
        }
        /**
        * Closes and destroys a SWAC component or a series of SWAC components
        *
        * @method beginClose
        * @param  nameComponents String array, or single string, of component name to close. Null otherwirse send begin close message to all dirty components
        * @param  broadcast Parameter for calling the method in broadcast or sequential mode (default:true)
        * @param  timeout Millisecond timeout required for the closing operation (default: SWAC_Config.TimeOuts.Close)
        * @param  closeOnCleanUpTimeOut In case of timeout. If true all components will be closed (default: SWAC_Config.Container.Behaviors.CloseOnCleanUpTimeOut)
        * @return {object} an object defer.promise
        */
        );
        /**
        * Closes and destroys a SWAC component or a series of SWAC components
        *
        * @method beginClose
        * @param  nameComponents String array, or single string, of component name to close. Null otherwirse send begin close message to all dirty components
        * @param  broadcast Parameter for calling the method in broadcast or sequential mode (default:true)
        * @param  timeout Millisecond timeout required for the closing operation (default: SWAC_Config.TimeOuts.Close)
        * @param  closeOnCleanUpTimeOut In case of timeout. If true all components will be closed (default: SWAC_Config.Container.Behaviors.CloseOnCleanUpTimeOut)
        * @return {object} an object defer.promise
        */
        this.beginClose = (nameComponents, broadcast = true, timeout, closeOnCleanUpTimeOut) => {
            var components = null, tmpcomponent = null, closeFlag = true, removeAllComponents = null, failCallback = null, succClb = null, i = 0, isDirty, guid = __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Guid.generate(), bag = {
                guid: guid
            };
            __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[guid] = bag;
            bag.beginCloseDeferer = new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Defer)();
            timeout = timeout || __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Close;
            broadcast = ((broadcast === null) || (broadcast === undefined)) ? true : broadcast;
            if (closeOnCleanUpTimeOut !== null && closeOnCleanUpTimeOut !== undefined && typeof closeOnCleanUpTimeOut === 'boolean') {
                closeOnCleanUpTimeOut = closeOnCleanUpTimeOut;
            }
            else if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.Container.Behaviors.CloseOnCleanUpTimeOut !== null && __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.Container.Behaviors.CloseOnCleanUpTimeOut !== undefined && __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.Container.Behaviors.CloseOnCleanUpTimeOut !== '') {
                closeOnCleanUpTimeOut = __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.Container.Behaviors.CloseOnCleanUpTimeOut;
            }
            else {
                closeOnCleanUpTimeOut = true;
            }
            bag.closeOnCleanUpTimeOut = closeOnCleanUpTimeOut;
            bag.closingBroadcast = broadcast;
            bag.loopInterrupted = false;
            if ((nameComponents === null) || (nameComponents === undefined)) {
                components = this.get();
            }
            else {
                if (Array.isArray(nameComponents)) {
                    components = [];
                    for (i = 0; i < nameComponents.length; i++) {
                        tmpcomponent = this._internal.getCmpList({ name: nameComponents[i] });
                        if (tmpcomponent) {
                            components.push(tmpcomponent);
                        }
                    }
                }
                else {
                    components = this._internal.getCmpList({ name: nameComponents });
                    if (components) {
                        components = [components];
                    }
                }
                if (components === null || components === undefined || components.length === 0) {
                    bag.beginCloseDeferer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13015));
                    delete __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[guid];
                    return bag.beginCloseDeferer.promise;
                }
            }
            if (!broadcast && (timeout && timeout < __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.CleanUp * components.length)) {
                __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Warning: Close timeout is less than the sum of each component\'s timeout', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
            }
            bag.closingComponents = []; // Array of object {component: SWAC.Component, name: string}
            bag.closingComponentsNames = []; // Array of component's name to close
            for (i = 0; i < components.length; i++) {
                if (components[i] !== null) {
                    bag.closingComponentsNames.push(components[i].name());
                    bag.closingComponents.push({ component: components[i], name: components[i].name() });
                }
            }
            removeAllComponents = function () {
                for (i = 0; i < components.length; i++) {
                    if (components[i] !== null) {
                        components[i].beginRemove().catch(() => { });
                    }
                }
            };
            if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                bag.beginCloseTimer = window.setTimeout(() => {
                    if (closeOnCleanUpTimeOut) {
                        removeAllComponents();
                    }
                    else {
                        bag.beginCloseDeferer.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13011));
                        delete __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[guid];
                    }
                }, timeout);
            }
            failCallback = (reason) => {
                if (reason.reasonCode !== 11005 || !closeOnCleanUpTimeOut) {
                    bag.beginCloseDeferer.reject(reason);
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                        window.clearTimeout(bag.beginCloseTimer);
                    }
                    delete __classPrivateFieldGet$2(this, _SWAC_Container__beginCloseCalls, "f")[guid];
                }
                else {
                    if (broadcast) {
                        return;
                    }
                    i++;
                    if (components[i]) {
                        isDirty = components[i]._internal.lastIsDirtyValue;
                        if (isDirty) {
                            components[i].beginCleanUpRequest().then(succClb, failCallback);
                        }
                    }
                    else {
                        bag.loopInterrupted = false;
                    }
                }
            };
            succClb = function () {
                if (broadcast) {
                    return;
                }
                i++;
                if (components[i]) {
                    isDirty = components[i]._internal.lastIsDirtyValue;
                    if (isDirty) {
                        components[i].beginCleanUpRequest().then(succClb, failCallback);
                    }
                }
            };
            for (i = 0; i < components.length; i++) {
                if (components[i]) {
                    isDirty = components[i]._internal.lastIsDirtyValue;
                    if (isDirty) {
                        if (broadcast) {
                            closeFlag = false;
                        }
                        components[i].beginCleanUpRequest().then(succClb, failCallback);
                        if (!broadcast) {
                            bag.loopInterrupted = true;
                            break;
                        }
                    }
                }
            }
            if ((broadcast && closeFlag) || (!broadcast && !bag.loopInterrupted)) {
                removeAllComponents();
                if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                    window.clearTimeout(bag.beginCloseTimer);
                }
            }
            return bag.beginCloseDeferer.promise;
        };
        this.getLanguage = () => {
            return __classPrivateFieldGet$2(this, _SWAC_Container__language, "f");
        };
        /**
        * Sets the current language of the container
        *
        * @private
        * @method setLanguage
        * @param {string} tag language tag according to [BCP47]
        */
        this.setLanguage = (tag) => {
            __classPrivateFieldSet$1(this, _SWAC_Container__language, tag, "f");
            var components = this._internal.getCmpList();
            if (components && components.length > 0) {
                components.forEach((cmp) => {
                    if (cmp && cmp.status && cmp.status.open('language')) {
                        __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Communication._internal.call(cmp._internal.iframe.getIFrame().name, 'setPrivateDPC', ['language', tag]);
                    }
                    cmp = null;
                });
            }
            components = null;
        };
        /**
        * Provides access to internal container status dpc structure
        *
        * @property status
        * @return {object} returns the status dpc
        */
        this.status = null;
        _SWAC_Container__identify.set(this, (iframe, published) => {
            var registry = published ? __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f") : __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f"), key = null, component = null, cmpIframe = null;
            for (key in registry) {
                if (registry.hasOwnProperty(key)) {
                    component = registry[key];
                    if (registry === __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")) {
                        cmpIframe = (typeof component.iframe.getIFrame === 'function') ? component.iframe.getIFrame() : component.iframe;
                        if ((cmpIframe.contentWindow === iframe) || (cmpIframe === iframe)) {
                            cmpIframe = null;
                            return component;
                        }
                    }
                    else {
                        var cc = component.hasOwnProperty('_internal') ? component._internal : component;
                        cmpIframe = (typeof cc.iframe.getIFrame === 'function') ? cc.iframe.getIFrame() : cc.iframe;
                        if ((cmpIframe.contentWindow === iframe) || (cmpIframe === iframe)) {
                            cmpIframe = null;
                            return component;
                        }
                    }
                }
            }
            cmpIframe = null;
            // If started searching within currently created components, also search within those already published
            if (!published) {
                return this._internal.identify(iframe, true);
            }
            return null;
        });
        _SWAC_Container__accept.set(this, (iframe) => {
            var component = this._internal.identify(iframe);
            if (component && component.promise) {
                if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                    window.clearTimeout(component.timeout);
                }
                component.state = 'hidden';
                __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name] = new (__classPrivateFieldGet$2(this, _SWAC_Container__componentClass, "f"))(__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f"), component.name, component.iframe, component.type, component.settings, component.lastUrl, __classPrivateFieldGet$2(this, _SWAC_Container__onReady, "f"));
                __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name]._internal.notReady = true;
                __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name]._internal.lastIsDirtyValue = false;
                __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name]._internal.secret = component.secret;
                if (component.attributes) {
                    __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name].attributes = component.attributes;
                }
                if (component.authentication) { // component requested handshake
                    __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name]._internal.beginHandshake(__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.Container.Authentication.TlsHandler, __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Authentication.Handshake).then(() => {
                        __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Authentication ok.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                    }, () => {
                        var comp = __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[component.name];
                        if (comp) {
                            __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.log('Authentication failed.', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Logging.Level.External);
                            comp.beginRemove({ reason: 'auth-failed' });
                        }
                    });
                }
                delete __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[component.name];
                component.promise.fulfill(component);
                // Creation-phase in component life-cycle successfull
                __classPrivateFieldGet$2(this, _SWAC_Container__onCreated, "f").notify({ name: component.name, fullname: component.fullname }, true);
                return true;
            }
            else {
                return false;
            }
        });
        _SWAC_Container__discardComponent.set(this, (iframe) => {
            var component = __classPrivateFieldGet$2(this, _SWAC_Container__identify, "f").call(this, iframe);
            if (component) {
                if (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Config.TimeOuts.Enabled) {
                    window.clearTimeout(component.timeout);
                }
                component.state = 'removing';
                if (component.promise) {
                    component.promise.reject(new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(13010));
                }
                __classPrivateFieldSet$1(this, _SWAC_Container__componentRemovalInProgress, true, "f");
                component.iframe.destroy();
                // Creation-phase in component life-cycle failed
                __classPrivateFieldGet$2(this, _SWAC_Container__fireOnFailure, "f").call(this, component.name, 'creation', 'Component discarded by communication protocol', false);
                delete __classPrivateFieldGet$2(this, _SWAC_Container__creationRegistry, "f")[component.name];
            }
        });
        this._internal = {
            accept: __classPrivateFieldGet$2(this, _SWAC_Container__accept, "f"),
            discard: __classPrivateFieldGet$2(this, _SWAC_Container__discardComponent, "f"),
            remove: __classPrivateFieldGet$2(this, _SWAC_Container__removeComponent, "f"),
            identify: __classPrivateFieldGet$2(this, _SWAC_Container__identify, "f"),
            setComponentInternalStatus: __classPrivateFieldGet$2(this, _SWAC_Container__setComponentInternalStatus, "f"),
            getComponentInternalStatus: __classPrivateFieldGet$2(this, _SWAC_Container__getComponentInternalStatus, "f"),
            fireOnFailure: __classPrivateFieldGet$2(this, _SWAC_Container__fireOnFailure, "f"),
            checkIframe: __classPrivateFieldGet$2(this, _SWAC_Container__checkIframe, "f"),
            isSWACComponent: __classPrivateFieldGet$2(this, _SWAC_Container__isSWACComponent, "f"),
            getCmpList: __classPrivateFieldGet$2(this, _SWAC_Container__getCmpList, "f")
        };
        __classPrivateFieldSet$1(this, _SWAC_Container__swac, SWAC, "f");
        __classPrivateFieldSet$1(this, _SWAC_Container__onFailure, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Eventing.Publisher)('onFailure'), "f");
        __classPrivateFieldSet$1(this, _SWAC_Container__onCreated, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Eventing.Publisher)('onCreated'), "f");
        __classPrivateFieldSet$1(this, _SWAC_Container__onRemoved, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Eventing.Publisher)('onRemoved'), "f");
        __classPrivateFieldSet$1(this, _SWAC_Container__onReady, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Eventing.Publisher)('onReady'), "f");
        __classPrivateFieldSet$1(this, _SWAC_Container__componentClass, SWAC_Component, "f");
        __classPrivateFieldSet$1(this, _SWAC_Container__status, (new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").DPC.Node)(null, 'Owner', __classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").DPC.Permissions.Read, 'status')), "f");
        __classPrivateFieldGet$2(this, _SWAC_Container__status, "f").set('Owner', 'isDirty', false, 'boolean');
        __classPrivateFieldGet$2(this, _SWAC_Container__onRemoved, "f").event.subscribe(__classPrivateFieldGet$2(this, _SWAC_Container__compDisappears, "f"));
        Mutator.registerMO((removedSwacIFrames) => {
            if (removedSwacIFrames.length > 0 && __classPrivateFieldGet$2(this, _SWAC_Container__componentRemovalInProgress, "f")) {
                __classPrivateFieldSet$1(this, _SWAC_Container__componentRemovalInProgress, false, "f");
            }
            else {
                removedSwacIFrames.forEach((removedIFrame) => {
                    if (removedIFrame.type) {
                        let iframeL = [...removedIFrame.node.querySelectorAll('IFRAME')];
                        iframeL.push(...removedIFrame.node.shadowRoot.querySelectorAll('IFRAME'));
                        if (iframeL.length > 0 && typeof iframeL[0].SWACLoaded === 'boolean') {
                            removedIFrame.node.kit.Container._internal.fireOnFailure(iframeL[0].name, 'integrityCheck', 'Component integrity is compromised', false);
                            removedIFrame.node.kit.Container._internal.remove(iframeL[0].name, null, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(15005));
                        }
                    }
                    else {
                        // check name on current kit instance
                        if (Object.getOwnPropertyNames(__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")).some((x) => __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[x].fullname().indexOf(removedIFrame.name) !== -1)) {
                            __classPrivateFieldGet$2(this, _SWAC_Container__fireOnFailure, "f").call(this, removedIFrame.name, 'integrityCheck', 'Component integrity is compromised', false);
                            __classPrivateFieldGet$2(this, _SWAC_Container__removeComponent, "f").call(this, removedIFrame.name, null, new (__classPrivateFieldGet$2(this, _SWAC_Container__swac, "f").Reason)(15005));
                        }
                    }
                });
            }
        });
        __classPrivateFieldGet$2(this, _SWAC_Container__onCreated, "f").event.subscribe(() => {
            if (__classPrivateFieldGet$2(this, _SWAC_Container__observer, "f") === null) {
                __classPrivateFieldSet$1(this, _SWAC_Container__observer, Mutator, "f");
                Mutator.start();
            }
        });
        this.status = __classPrivateFieldGet$2(this, _SWAC_Container__status, "f").access('Owner');
        this.onCreated = __classPrivateFieldGet$2(this, _SWAC_Container__onCreated, "f").event;
        this.onReady = __classPrivateFieldGet$2(this, _SWAC_Container__onReady, "f").event;
        this.onRemoved = __classPrivateFieldGet$2(this, _SWAC_Container__onRemoved, "f").event;
        this.onFailure = __classPrivateFieldGet$2(this, _SWAC_Container__onFailure, "f").event;
    }
    get(filter) {
        var found = [], filterProp = null, i = 0, entry = null, sameAttr = null;
        if (filter) {
            if (typeof filter !== 'object') {
                return [];
            }
            else {
                for (filterProp in filter) {
                    if (filter.hasOwnProperty(filterProp)) {
                        if (filterProp !== 'name' &&
                            filterProp !== 'type' &&
                            filterProp !== 'dirty' &&
                            filterProp !== 'attributes' &&
                            filterProp !== 'guid' &&
                            filterProp !== 'fullname') {
                            return [];
                        }
                    }
                }
            }
            if (filter.name) {
                for (entry in __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")) {
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f").hasOwnProperty(entry)) {
                        if (__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry].name() === filter.name) {
                            found.push(__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry]);
                        }
                    }
                }
            }
            else {
                for (entry in __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")) {
                    if (__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f").hasOwnProperty(entry)) {
                        if (!__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry]._internal.secret) {
                            found.push(__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry]);
                        }
                    }
                }
            }
            if (filter.guid) {
                for (i = found.length - 1; i >= 0; i--) {
                    if (found[i] && found[i].guid() !== filter.guid) {
                        found.splice(i, 1);
                    }
                }
            }
            if (filter.fullname) {
                for (i = found.length - 1; i >= 0; i--) {
                    if (found[i] && found[i].fullname() !== filter.fullname) {
                        found.splice(i, 1);
                    }
                }
            }
            if (filter.type) {
                for (i = found.length - 1; i >= 0; i--) {
                    if (found[i] && found[i].type() !== filter.type) {
                        found.splice(i, 1);
                    }
                }
            }
            if (filter.dirty) {
                for (i = found.length - 1; i >= 0; i--) {
                    if (found[i] && found[i]._internal.lastIsDirtyValue !== filter.dirty) {
                        found.splice(i, 1);
                    }
                }
            }
            if (filter.attributes) {
                for (i = found.length - 1; i >= 0; i--) {
                    if (found[i] && found[i].attributes) {
                        sameAttr = true;
                        for (entry in filter.attributes) {
                            if (filter.attributes.hasOwnProperty(entry)) {
                                if (!found[i].attributes.hasOwnProperty(entry) || found[i].attributes[entry] !== filter.attributes[entry]) {
                                    sameAttr = false;
                                    break;
                                }
                            }
                        }
                        if (!sameAttr) {
                            found.splice(i, 1);
                        }
                    }
                }
            }
        }
        else {
            for (entry in __classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")) {
                if (__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f").hasOwnProperty(entry) && !__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry]._internal.secret) {
                    found.push(__classPrivateFieldGet$2(this, _SWAC_Container__publicRegistry, "f")[entry]);
                }
            }
        }
        return (filter && (filter.name || filter.guid || filter.fullname) && (!filter.type && !filter.dirty && !filter.attributes)) ? found[0] : found;
    }
}
_SWAC_Container__swac = new WeakMap(), _SWAC_Container__language = new WeakMap(), _SWAC_Container__componentRemovalInProgress = new WeakMap(), _SWAC_Container__onFailure = new WeakMap(), _SWAC_Container__onCreated = new WeakMap(), _SWAC_Container__onRemoved = new WeakMap(), _SWAC_Container__onReady = new WeakMap(), _SWAC_Container__componentClass = new WeakMap(), _SWAC_Container__observer = new WeakMap(), _SWAC_Container__beginCloseCalls = new WeakMap(), _SWAC_Container__publicRegistry = new WeakMap(), _SWAC_Container__creationRegistry = new WeakMap(), _SWAC_Container__status = new WeakMap(), _SWAC_Container__getCmpList = new WeakMap(), _SWAC_Container__removeComponent = new WeakMap(), _SWAC_Container__beginCreateIFrame = new WeakMap(), _SWAC_Container__fireOnFailure = new WeakMap(), _SWAC_Container__isSWACComponent = new WeakMap(), _SWAC_Container__checkIframe = new WeakMap(), _SWAC_Container__internalBeginCreate = new WeakMap(), _SWAC_Container__setComponentInternalStatusInBag = new WeakMap(), _SWAC_Container__updateContainerDirtyState = new WeakMap(), _SWAC_Container__setComponentInternalStatus = new WeakMap(), _SWAC_Container__getComponentInternalStatus = new WeakMap(), _SWAC_Container__findAndRemoveComponentfromList = new WeakMap(), _SWAC_Container__compDisappears = new WeakMap(), _SWAC_Container__identify = new WeakMap(), _SWAC_Container__accept = new WeakMap(), _SWAC_Container__discardComponent = new WeakMap();
SWAC_Container.version = '2.0.1';

var __classPrivateFieldSet = (undefined && undefined.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet$1 = (undefined && undefined.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SWAC_Services_instances, _SWAC_Services__services, _SWAC_Services__serviceOptions, _SWAC_Services__serviceContainerInstance, _SWAC_Services__handlers, _SWAC_Services__swac, _SWAC_Services__onServiceCreated, _SWAC_Services__onServiceRemoved, _SWAC_Services__cache, _SWAC_Services__handler, _SWAC_Services__convertNames, _SWAC_Services__beginRequestService, _SWAC_Services__removeServices, _SWAC_Services__callMethod;
class SWAC_Services {
    constructor(SWACInstance) {
        _SWAC_Services_instances.add(this);
        _SWAC_Services__services.set(this, {});
        _SWAC_Services__serviceOptions.set(this, {});
        _SWAC_Services__serviceContainerInstance.set(this, {});
        _SWAC_Services__handlers.set(this, []);
        _SWAC_Services__swac.set(this, null);
        _SWAC_Services__onServiceCreated.set(this, null);
        _SWAC_Services__onServiceRemoved.set(this, null);
        _SWAC_Services__cache.set(this, {}); // stores all component-bound services (those are the instances, singletons are used directly from the registry) -> _cache[componentname][service]
        /**
        * Return the array of services names available in container
        *
        * @method list
        * @param {object} options filter object operating on service options
        * @return {Object} List of services names provided by container
        */
        this.list = (options) => {
            var propName = '', parkFilter = [], serviceName = '', filterOK = true;
            for (serviceName in __classPrivateFieldGet$1(this, _SWAC_Services__services, "f")) {
                if (__classPrivateFieldGet$1(this, _SWAC_Services__services, "f").hasOwnProperty(serviceName)) {
                    if (typeof options === 'object') {
                        filterOK = true;
                        for (propName in options) {
                            if (options.hasOwnProperty(propName)) {
                                if (typeof __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[serviceName][propName] !== 'undefined') {
                                    filterOK = filterOK && (__classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[serviceName][propName] === options[propName]);
                                }
                                else {
                                    filterOK = false;
                                    break;
                                }
                            }
                        }
                        if (filterOK) {
                            parkFilter.push(serviceName);
                        }
                    }
                    else {
                        parkFilter.push(serviceName);
                    }
                }
            }
            return parkFilter;
        };
        /**
         * Return the options of requested service
         *
         * @method getInfo
         * @param {String} serviceName Name of the service
         * @return {Object} Options object.
        */
        this.getInfo = (serviceName) => {
            return __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f").hasOwnProperty(serviceName) ? __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[serviceName] : {};
        };
        /**
         * Return the container instance of requested service
         *
         * @method getLocal
         * @param {String} name Name of the service
         * @return {Object} Instance instance of the service
        */
        this.getLocal = (name) => {
            return __classPrivateFieldGet$1(this, _SWAC_Services__serviceContainerInstance, "f").hasOwnProperty(name) ? __classPrivateFieldGet$1(this, _SWAC_Services__serviceContainerInstance, "f")[name] : null;
        };
        /**
        * Registers a service to be available for a SWAC component
        *
        * @method register
        * @param {String} name Name of the service to register
        * @param {Object} service service
        * @param {Object} options service options
        * @param {Object} local container service
        * @return {function} Returns true if service is not yet registered, false otherwise
        */
        this.register = (name, service, options, local) => {
            var optionsProp = '', ServiceConstructor = null;
            if (!name || !name.match('^[a-zA-Z0-9_.]*$')) {
                __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Logging.log('Service name is not valid. It contains not Alphanumeric characters only dots and underscores are allowed.', __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Logging.Level.External);
                return false;
            }
            if (__classPrivateFieldGet$1(this, _SWAC_Services__services, "f")[name]) {
                return false;
            }
            __classPrivateFieldGet$1(this, _SWAC_Services__services, "f")[name] = service;
            __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[name] = {};
            if (options && (typeof options === 'object')) {
                for (optionsProp in options) {
                    if (options.hasOwnProperty(optionsProp)) {
                        __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[name][optionsProp] = options[optionsProp];
                    }
                }
            }
            __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[name]['singleton'] = !(service instanceof Function); //predefined info
            if (typeof __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[name]['delegable'] !== 'boolean') {
                __classPrivateFieldGet$1(this, _SWAC_Services__serviceOptions, "f")[name]['delegable'] = true;
            }
            if (local) {
                if (local instanceof Function) {
                    ServiceConstructor = local;
                    __classPrivateFieldGet$1(this, _SWAC_Services__serviceContainerInstance, "f")[name] = new ServiceConstructor();
                }
                else {
                    __classPrivateFieldGet$1(this, _SWAC_Services__serviceContainerInstance, "f")[name] = local;
                }
            }
            return true;
        };
        _SWAC_Services__beginRequestService.set(this, (name, component) => {
            var interfaces = Object.getOwnPropertyNames(__classPrivateFieldGet$1(this, _SWAC_Services__services, "f")), expose, isSingleton, realCmpName = component, answerDefer = new (__classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Defer)(), proceedDefer = new (__classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Defer)(), proceedPromise, fullname = __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.getFullName(), prealCmpName = component;
            if (Array.isArray(realCmpName)) {
                realCmpName = JSON.stringify(realCmpName);
            }
            proceedPromise = proceedDefer.promise.then((servObj) => {
                var api = {}, events = [], property, serviceDest = __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.getFullName() || ['<root>'], park;
                if (typeof servObj === 'object' && typeof servObj.name === 'string') {
                    return servObj;
                }
                for (property in servObj) {
                    if (servObj.hasOwnProperty(property)) {
                        // Parse available Methods
                        if (typeof servObj[property] === 'function') {
                            api[property] = __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.estractParameters(servObj[property]);
                        }
                        // Parse available Events
                        else if ((typeof servObj[property] === 'object') &&
                            (servObj[property].subscribe) &&
                            (servObj[property].subscribe.length === 1)) {
                            // Subscribe to event and let handler call aproporate call towards container
                            park = __classPrivateFieldGet$1(this, _SWAC_Services_instances, "m", _SWAC_Services__handler).call(this, realCmpName, property, name);
                            servObj[property].subscribe(park);
                            __classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f").push({ component: realCmpName, property: property, handler: park, event: servObj[property] });
                            events.push(property);
                        }
                    }
                }
                return { name: name, api: api, events: events, provider: serviceDest };
            }, (reason) => {
                throw reason;
            });
            if (interfaces.indexOf(name) >= 0) {
                // Check if it's a singleton or we have to create an instance
                expose = __classPrivateFieldGet$1(this, _SWAC_Services__services, "f")[name]; // Constructor of a service gets passed in name of the originating component
                isSingleton = !(expose instanceof Function);
                if (!isSingleton) {
                    __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[realCmpName] = (__classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[realCmpName] || {});
                    if (__classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[realCmpName][name]) {
                        expose = __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[realCmpName][name];
                    }
                    else {
                        expose = new (__classPrivateFieldGet$1(this, _SWAC_Services__services, "f")[name])(realCmpName);
                        __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[realCmpName][name] = expose;
                        if (fullname === null) {
                            fullname = ['<root>'];
                        }
                        if (fullname.length + 1 === prealCmpName.length) {
                            prealCmpName = prealCmpName.toString().substring(fullname.toString().length + 1, prealCmpName.toString().length);
                            __classPrivateFieldGet$1(this, _SWAC_Services__onServiceCreated, "f").notify({ component: __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.getRealComponentName(prealCmpName), fullname: prealCmpName, service: name, instance: expose });
                        }
                        else {
                            __classPrivateFieldGet$1(this, _SWAC_Services__onServiceCreated, "f").notify({ component: JSON.stringify(__classPrivateFieldGet$1(this, _SWAC_Services_instances, "m", _SWAC_Services__convertNames).call(this, prealCmpName)), fullname: JSON.stringify(prealCmpName), service: name, instance: expose, delegated: true });
                        }
                    }
                }
                proceedPromise.then((serviceInf) => {
                    answerDefer.fulfill(serviceInf);
                }, (reason) => {
                    answerDefer.reject(reason);
                });
                proceedDefer.fulfill(expose);
            }
            else if (typeof __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Hub.instance === 'object') {
                __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Hub.instance.services._internal.beginGetInternal(name, component).then((value) => {
                    proceedDefer.fulfill(value);
                    proceedPromise.then(function (serviceInf) {
                        answerDefer.fulfill(serviceInf);
                    }, function (reason) {
                        answerDefer.reject(reason);
                    });
                }, (reason) => {
                    answerDefer.reject(reason);
                });
            }
            else {
                answerDefer.reject(new (__classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Reason)(12001));
            }
            return answerDefer.promise;
        });
        _SWAC_Services__removeServices.set(this, (componentName) => {
            var cachedCmpService = Object.getOwnPropertyNames(__classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")), cmpList = [componentName], i = 0, relCmpName = JSON.parse(componentName), otherCmp = [], isNephew = true, j = 0, cs = null, serviceinstances, component, prealCmpName, fullname = __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.getFullName();
            for (i = 0; i < cachedCmpService.length; i++) {
                if (cachedCmpService[i].length > componentName.length) { // it can be a nephew
                    otherCmp = JSON.parse(cachedCmpService[i]);
                    if (otherCmp.length > relCmpName.length) {
                        isNephew = true;
                        for (j = 0; j < relCmpName.length && isNephew; j++) {
                            if (relCmpName[j] !== otherCmp[j]) {
                                isNephew = false;
                            }
                        }
                        if (isNephew) {
                            cmpList.push(cachedCmpService[i]);
                        }
                    }
                }
            }
            for (j = 0; j < cmpList.length; j++) {
                component = cmpList[j];
                cs = __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[component];
                // remove handlers
                for (i = __classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f").length - 1; i >= 0; i--) {
                    if (__classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f")[i].component.substring(__classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f")[i].component.lastIndexOf(','), __classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f")[i].component.length) === component.substring(component.lastIndexOf(','), component.length)) {
                        if (__classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f")[i].event.unsubscribe) {
                            __classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f")[i].event.unsubscribe(__classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f")[i].handler);
                        }
                        __classPrivateFieldGet$1(this, _SWAC_Services__handlers, "f").splice(i, 1);
                    }
                }
                if (cs) {
                    serviceinstances = Object.getOwnPropertyNames(cs);
                    prealCmpName = JSON.parse(component);
                    for (i = 0; i < serviceinstances.length; i++) {
                        if (fullname === null) {
                            fullname = ['<root>'];
                        }
                        if (fullname.length + 1 === prealCmpName.length) {
                            prealCmpName = prealCmpName.toString().substring(fullname.toString().length + 1, prealCmpName.toString().length);
                            __classPrivateFieldGet$1(this, _SWAC_Services__onServiceRemoved, "f").notify({ component: __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.getRealComponentName(prealCmpName), fullname: prealCmpName, service: serviceinstances[i] });
                        }
                        else {
                            __classPrivateFieldGet$1(this, _SWAC_Services__onServiceRemoved, "f").notify({ component: JSON.stringify(__classPrivateFieldGet$1(this, _SWAC_Services_instances, "m", _SWAC_Services__convertNames).call(this, prealCmpName)), fullname: JSON.stringify(prealCmpName), service: serviceinstances[i], delegated: true });
                        }
                        delete __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[component][serviceinstances[i]];
                    }
                }
            }
        });
        _SWAC_Services__callMethod.set(this, (componentFull, service, method, args) => {
            var svc = null, res = null, component = componentFull;
            if (Array.isArray(component)) {
                component = JSON.stringify(componentFull);
            }
            if (__classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[component] && __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[component][service]) {
                svc = __classPrivateFieldGet$1(this, _SWAC_Services__cache, "f")[component][service];
                res = svc[method].apply(svc, args);
            }
            else if (__classPrivateFieldGet$1(this, _SWAC_Services__services, "f")[service]) {
                svc = __classPrivateFieldGet$1(this, _SWAC_Services__services, "f")[service];
                res = svc[method].apply(svc, args);
            }
            return res;
        }
        /**
         * Fired whenever a component-specific service instance got created
         *
         * @event onServiceCreated
         */
        );
        this._internal = {
            beginRequestService: __classPrivateFieldGet$1(this, _SWAC_Services__beginRequestService, "f"),
            removeServices: __classPrivateFieldGet$1(this, _SWAC_Services__removeServices, "f"),
            callMethod: __classPrivateFieldGet$1(this, _SWAC_Services__callMethod, "f")
        };
        __classPrivateFieldSet(this, _SWAC_Services__swac, SWACInstance, "f");
        __classPrivateFieldSet(this, _SWAC_Services__onServiceCreated, new (__classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Eventing.Publisher)('onServiceCreated'), "f");
        __classPrivateFieldSet(this, _SWAC_Services__onServiceRemoved, new (__classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Eventing.Publisher)('onServiceRemoved'), "f");
        this.onServiceCreated = __classPrivateFieldGet$1(this, _SWAC_Services__onServiceCreated, "f").event;
        this.onServiceRemoved = __classPrivateFieldGet$1(this, _SWAC_Services__onServiceRemoved, "f").event;
    }
}
_SWAC_Services__services = new WeakMap(), _SWAC_Services__serviceOptions = new WeakMap(), _SWAC_Services__serviceContainerInstance = new WeakMap(), _SWAC_Services__handlers = new WeakMap(), _SWAC_Services__swac = new WeakMap(), _SWAC_Services__onServiceCreated = new WeakMap(), _SWAC_Services__onServiceRemoved = new WeakMap(), _SWAC_Services__cache = new WeakMap(), _SWAC_Services__beginRequestService = new WeakMap(), _SWAC_Services__removeServices = new WeakMap(), _SWAC_Services__callMethod = new WeakMap(), _SWAC_Services_instances = new WeakSet(), _SWAC_Services__handler = function _SWAC_Services__handler(componentName, eventName, service) {
    return (event) => {
        __classPrivateFieldGet$1(this, _SWAC_Services__swac, "f").Communication._internal.fire(componentName, eventName, event, service);
    };
}, _SWAC_Services__convertNames = function _SWAC_Services__convertNames(source) {
    var convertedList = [], item = null;
    if (Array.isArray(source)) {
        for (item in source) {
            if (source.hasOwnProperty(item)) {
                convertedList.push(__classPrivateFieldGet$1(this, _SWAC_Services__swac, "f")._internal.Utils.getRealComponentName(source[item]));
            }
        }
    }
    return convertedList;
};

var __classPrivateFieldGet = (undefined && undefined.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SWAC__swacObj;
class containerImports {
}
containerImports.SWAC_Base = SWAC_Base$1;
containerImports.SWAC_Container = SWAC_Container;
class baseFn extends containerImports.SWAC_Base {
    constructor(initMode = true) {
        super(initMode);
        this._constructorBaseFn = (SWACObj) => {
            if (typeof Promise === 'undefined') {
                throw new Error('SWAC will not run in this environment, Promise is not defined');
            }
            try {
                baseFn.checkBoot(SWACObj.swacInstance);
            }
            catch (e) { }
        };
        if (initMode) {
            this._constructorBaseFn({ swacType: baseFn, swacInstance: this });
        }
    }
    static checkBoot(instance, SWACClass) {
        let window = self;
        if ((window['SWACBoot'] || window['WebCC']) && (!window['SWAC'] || (typeof window['SWAC'] === 'object' && typeof window['SWAC'].Communication !== 'object') || (typeof window['SWAC'] === 'undefined'))) {
            if (window.hasOwnProperty('SWACBoot')) {
                if (baseFn['isNewerVersion'](window['SWACBoot'].version, '2.0.0')) { // backward compatibility
                    let swacInstance = instance || new SWACClass();
                    swacInstance.Communication._internal['isBootInstace'] = true;
                    window['SWAC'] = swacInstance;
                }
                else {
                    // new boot around
                    if (window['SWACBoot']._internal.swacRef === null) {
                        let swacInstance = instance || new SWACClass();
                        swacInstance.Communication._internal['isBootInstace'] = true;
                        window['SWACBoot']._internal.swacRef = swacInstance;
                    }
                }
            }
            if (window.hasOwnProperty('WebCC')) {
                if (baseFn['isNewerVersion'](window['WebCC'].version, '2.0.0')) { // backward compatibility
                    let swacInstance = instance || new SWACClass();
                    swacInstance.Communication._internal['isBootInstace'] = true;
                    window['SWAC'] = swacInstance;
                }
                else {
                    // new boot around
                    if (window['WebCC']._internal.swacRef === null) {
                        let swacInstance = instance || new SWACClass();
                        swacInstance.Communication._internal['isBootInstace'] = true;
                        window['WebCC']._internal.swacRef = swacInstance;
                    }
                }
            }
        }
    }
}
baseFn['isNewerVersion'] = (oldVer, newVer) => {
    const oldParts = oldVer.split('.');
    const newParts = newVer.split('.');
    for (var i = 0; i < newParts.length; i++) {
        const a = ~~newParts[i]; // parse int
        const b = ~~oldParts[i]; // parse int
        if (a > b)
            return true;
        if (a < b)
            return false;
    }
    return false;
};
class SWAC extends baseFn {
    constructor(initMode = true) {
        super(false);
        _SWAC__swacObj.set(this, {
            swacType: null,
            swacInstance: null
        });
        this.Container = null;
        this.Component = null;
        this.Services = null;
        if (initMode) {
            this._constructor({ swacType: SWAC, swacInstance: this });
        }
    }
    _constructor(SWACObj) {
        super._constructor(SWACObj);
        __classPrivateFieldGet(this, _SWAC__swacObj, "f").swacType = SWACObj.swacType;
        __classPrivateFieldGet(this, _SWAC__swacObj, "f").swacInstance = SWACObj.swacInstance;
        this.Container = new containerImports.SWAC_Container(__classPrivateFieldGet(this, _SWAC__swacObj, "f").swacInstance);
        this.Component = SWAC_Component;
        this.Services = new SWAC_Services(__classPrivateFieldGet(this, _SWAC__swacObj, "f").swacInstance);
        __classPrivateFieldGet(this, _SWAC__swacObj, "f").swacInstance._internal.getBase = function () {
            var baseString = getBaseString();
            baseString += 'let ' + containerImports.name + ' = {SWAC_Base : ' + SWAC_Base$1.name + '};\n';
            baseString += baseFn.toString();
            baseString += '\n' + baseFn.name + '.isNewerVersion =' + baseFn['isNewerVersion'].toString();
            baseString += '\n new ' + baseFn.name + '();\n';
            baseString += '})(globalThis);';
            return 'data:text/javascript;base64,' + globalThis.btoa('(function (window){' + unescape(encodeURIComponent(baseString)));
        };
        __classPrivateFieldGet(this, _SWAC__swacObj, "f").swacInstance._internal.getWebCCBase = function () {
            var baseString = WebCC_Base.toString();
            baseString += '\n new ' + WebCC_Base.name + '(window.WebCC, window.SWAC || window.WebCC._internal.swacRef);\n';
            baseString += '})(globalThis);';
            return 'data:text/javascript;base64,' + globalThis.btoa('(function (window){' + unescape(encodeURIComponent(baseString)));
        };
    }
}
_SWAC__swacObj = new WeakMap();
function getPool() {
    let SWACPool = Symbol.for('SWACPool');
    if (typeof globalThis[SWACPool] !== 'object') {
        globalThis[SWACPool] = {
            instances: {},
            globalInstances: null
        };
    }
    return globalThis[SWACPool];
}
function setInstance(instance, instanceName = '') {
    let Pool = getPool();
    instanceName = (typeof instanceName === 'string') ? instanceName : '';
    if (instanceName.length > 0) {
        if (!Pool.instances.hasOwnProperty(instanceName)) {
            Pool.instances[instanceName] = instance;
        }
        else {
            throw "SWAC: setting multiple instance on same Instance name [" + instance + "]";
        }
    }
    else {
        if (Pool.globalInstances === null) {
            Pool.globalInstances = instance;
        }
        else {
            throw "SWAC: setting multiple instance on default Instance name";
        }
    }
}
function getInstance(instanceName = '', minVersion = '') {
    let Pool = getPool(), kit = null, errorMsg;
    if ((typeof instanceName === 'string') && instanceName.length > 0) {
        errorMsg = new SWAC_Exception(6003, instanceName); //"SWAC: no compatible version for Instance name ["+instanceName+"]";
        if (Pool.instances.hasOwnProperty(instanceName)) {
            kit = Pool.instances[instanceName];
        }
    }
    else {
        errorMsg = new SWAC_Exception(6004); //"SWAC: no compatible version for default Instance name";
        kit = Pool.globalInstances;
    }
    if (kit && (typeof minVersion === 'string') && minVersion.length > 0) { // version filtering
        if (minVersion !== kit.version && !baseFn.isNewerVersion(minVersion, kit.version)) {
            throw errorMsg;
        }
    }
    return kit;
}
class SWACClass extends SWAC {
    constructor(instanceName, constraints) {
        super();
        let minVersion = (constraints && typeof constraints === "object" &&
            constraints.hasOwnProperty("minVersion")) ? constraints.minVersion : undefined;
        if (typeof globalThis.SWAC !== 'undefined' &&
            globalThis.SWAC !== null &&
            typeof globalThis.SWAC.version === 'string' &&
            typeof globalThis.SWAC.Container !== 'undefined' &&
            baseFn.isNewerVersion(globalThis.SWAC.version, '2.0.0')) {
            if (typeof instanceName !== "undefined") {
                throw new SWAC_Exception(6001); //"SWAC 1.X.X version detected, no support for instanceName";
            }
            if (minVersion !== undefined && baseFn.isNewerVersion(globalThis.SWAC.version, minVersion)) {
                throw new SWAC_Exception(6002, minVersion); //"SWAC 1.X.X version detected, no support for minVersion ["+minVersion+"]";
            }
            return globalThis.SWAC;
        }
        _checkBoot();
        let instance = getInstance(instanceName, minVersion);
        if (instance) {
            return instance;
        }
        setInstance(this, instanceName);
    }
}
let reEntrancy = false;
function _checkBoot() {
    if (reEntrancy) {
        return;
    }
    reEntrancy = true;
    baseFn.checkBoot(null, SWACClass);
    reEntrancy = false;
}
_checkBoot();
var SWACClass$1 = SWACClass;
(function (SWACClass) {
    // Base
    class Authentication extends SWAC_Base$1.Authentication {
    }
    SWACClass.Authentication = Authentication;
    (function (DPC) {
        class Data extends SWAC_Base$1.DPC.Data {
        }
        DPC.Data = Data;
        class Node extends SWAC_Base$1.DPC.Node {
        }
        DPC.Node = Node;
        (function (Permissions) {
            Permissions[Permissions["None"] = 0] = "None";
            Permissions[Permissions["Read"] = 1] = "Read";
            Permissions[Permissions["Write"] = 2] = "Write";
        })(DPC.Permissions || (DPC.Permissions = {}));
        class Transaction extends SWAC_Base$1.DPC.Transaction {
        }
        DPC.Transaction = Transaction;
    })(SWACClass.DPC || (SWACClass.DPC = {}));
    class Hub extends SWAC_Base$1.Hub {
    }
    SWACClass.Hub = Hub;
    // Container
    class Component extends SWAC_Component {
    }
    SWACClass.Component = Component;
    class Container extends SWAC_Container {
    }
    SWACClass.Container = Container;
    class Interfaces extends SWAC_Interfaces {
    }
    SWACClass.Interfaces = Interfaces;
    class Services extends SWAC_Services {
    }
    SWACClass.Services = Services;
})(SWACClass || (SWACClass = {}));

export { SWACClass, SWACClass$1 as default };
